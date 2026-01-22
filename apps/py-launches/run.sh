#!/bin/bash
pip install virtualenv
python -m venv myenv
source myenv/bin/activate
pip install -r requirements.txt
python -m pytest app/tests/test_launch_service.py

uvicorn app.main:app --host 0.0.0.0 --port 8000