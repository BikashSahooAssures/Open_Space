import logging
import os
from datetime import datetime, timedelta
from logging.handlers import TimedRotatingFileHandler
from pathlib import Path


def get_logger(name=None):
    logger = logging.getLogger(name if name else __name__)
    logger.setLevel(logging.INFO)

    if logger.handlers:
        return logger

    root_dir = (os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__)))))
    now = datetime.now()
    year = now.strftime("%Y")
    month = now.strftime("%m")
    day = now.strftime("%d")

    # 🔹 Build path: screenshots/YYYY/MM/DD
    log_dir = os.path.join(root_dir, "logs", year, month, day)
    os.makedirs(log_dir, exist_ok=True)

    log_file = os.path.join(log_dir, "file.log")

    file_handler = TimedRotatingFileHandler(log_file, when = "midnight", interval= 1, backupCount=10, encoding="utf-8")
    # file_handler = RotatingFileHandler(log_file, backupCount=10)

    formatter = logging.Formatter("%(asctime)s - %(levelname)s - %(filename)s:%(lineno)d - %(message)s")

    file_handler.setFormatter(formatter)

    logger.addHandler(file_handler)

    return logger
