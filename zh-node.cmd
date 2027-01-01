@echo off
REM 用 Electron(Trae CN) 的 ELECTRON_RUN_AS_NODE 模式模拟 node.exe
REM ELECTRON_NO_ASAR=1 + noAsarRunner 双保险，禁用 asar fs 拦截
set ELECTRON_RUN_AS_NODE=1
set ELECTRON_NO_ASAR=1
if "%~1"=="" goto run_direct
REM 若参数不是以 noasar-runner.js 开头，则用 runner 加载（先置 noAsar 再 require 原脚本）
set SCRIPT=%~1
"C:\Users\Administrator\AppData\Local\Programs\Trae CN\Trae CN.exe" "D:\capy-zh\noasar-runner.cmd.tmp" %* >nul 2>&1
exit /b
:run_direct
"C:\Users\Administrator\AppData\Local\Programs\Trae CN\Trae CN.exe" %*