from alembic import command
from alembic.config import Config
from sqlalchemy import create_engine, inspect
from app.core.config import get_settings


def test_migrations_upgrade_downgrade(tmp_path, monkeypatch):
    url = f"sqlite:///{(tmp_path / 'migration.db').as_posix()}"
    monkeypatch.setenv("DATABASE_URL", url)
    get_settings.cache_clear()
    config = Config("alembic.ini")
    try:
        command.upgrade(config, "head")
        engine = create_engine(url)
        assert "contact_messages" in inspect(engine).get_table_names()
        engine.dispose()
        command.downgrade(config, "base")
        engine = create_engine(url)
        assert "contact_messages" not in inspect(engine).get_table_names()
        engine.dispose()
    finally:
        get_settings.cache_clear()
