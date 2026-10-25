$ErrorActionPreference = 'Stop'
function Open-Cdp {
    $targets = Invoke-RestMethod -Uri 'http://127.0.0.1:9238/json/list'
    $target = @($targets | Where-Object { $_.type -eq 'page' })[0]
    $script:socket = [Net.WebSockets.ClientWebSocket]::new()
    $script:socket.ConnectAsync([Uri]$target.webSocketDebuggerUrl, [Threading.CancellationToken]::None).GetAwaiter().GetResult()
    $script:commandId = 0
}
function Invoke-Cdp($method, $parameters = @{}) {
    $script:commandId++
    $requestId = $script:commandId
    $json = @{ id = $requestId; method = $method; params = $parameters } | ConvertTo-Json -Depth 25 -Compress
    $bytes = [Text.Encoding]::UTF8.GetBytes($json)
    $script:socket.SendAsync([ArraySegment[byte]]::new($bytes), [Net.WebSockets.WebSocketMessageType]::Text, $true, [Threading.CancellationToken]::None).GetAwaiter().GetResult()
    do {
        $stream = [IO.MemoryStream]::new()
        do {
            $buffer = New-Object byte[] 65536
            $received = $script:socket.ReceiveAsync([ArraySegment[byte]]::new($buffer), [Threading.CancellationToken]::None).GetAwaiter().GetResult()
            $stream.Write($buffer, 0, $received.Count)
        } while (-not $received.EndOfMessage)
        $response = [Text.Encoding]::UTF8.GetString($stream.ToArray()) | ConvertFrom-Json
        $stream.Dispose()
    } while ($response.id -ne $requestId)
    if ($response.error) { throw ($response.error | ConvertTo-Json -Compress) }
    return $response.result
}
function Get-BrowserValue($expression) {
    $result = Invoke-Cdp 'Runtime.evaluate' @{ expression=$expression; returnByValue=$true; awaitPromise=$true; userGesture=$true }
    if ($result.exceptionDetails) { throw ($result.exceptionDetails | ConvertTo-Json -Depth 8) }
    return $result.result.value
}
function Close-Cdp { $script:socket.Dispose() }
