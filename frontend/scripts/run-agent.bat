@echo off
REM Navigate to the agent directory
cd /d %~dp0\..\..\agno-agent-backend

REM Activate the virtual environment
call .venv\Scripts\activate.bat

REM Run the agent
.venv\Scripts\python.exe agent.py
