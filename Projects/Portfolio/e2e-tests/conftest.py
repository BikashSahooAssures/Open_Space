import os
import pytest


@pytest.fixture(scope="session")
def browser_type_launch_args(browser_type_launch_args):
    channel = os.getenv("PLAYWRIGHT_CHANNEL")
    return {**browser_type_launch_args, **({"channel": channel} if channel else {})}


@pytest.fixture
def site_url():
    return os.getenv("E2E_BASE_URL", "http://127.0.0.1:5173")
