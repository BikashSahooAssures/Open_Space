from pathlib import Path
from Projects.Pytest_Practice.configuration.logger import get_logger



# print(Path(__file__).resolve().parents[1])
print(__name__)

logg = get_logger(__name__)

print(logg.info(2+2))
print(logg.critical( Path(__name__)))
print(logg.error(Path(__file__)))
