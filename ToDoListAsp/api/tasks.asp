<%@ Language=VBScript %>
<!--#include file="../config.asp"-->
<!--#include file="../includes/db.asp"-->
<!--#include file="../includes/functions.asp"-->
<%
Response.AddHeader "Access-Control-Allow-Origin", "http://localhost:8080"
Response.AddHeader "Access-Control-Allow-Methods", "GET, POST, PUT, DELETE, OPTIONS"
Response.AddHeader "Access-Control-Allow-Headers", "Content-Type"
Response.AddHeader "Access-Control-Allow-Credentials", "true"

' Handle preflight OPTIONS request
If Request.ServerVariables("REQUEST_METHOD") = "OPTIONS" Then
    Response.End
End If

Dim method, id
method = Request.ServerVariables("REQUEST_METHOD")
id = Request.QueryString("id")

Select Case method
    Case "GET"
        If id <> "" Then
            Call GetTaskById(CInt(id))
        Else
            Call GetAllTasks()
        End If
    
    Case "POST"
        Call CreateTask()
    
    Case "PUT"
        If id <> "" Then
            Call UpdateTask(CInt(id))
        Else
            Call SendJSONResponse(False, "", "Task ID is required")
        End If
    
    Case "DELETE"
        If id <> "" Then
            Call DeleteTask(CInt(id))
        Else
            Call SendJSONResponse(False, "", "Task ID is required")
        End If
    
    Case Else
        Call SendJSONResponse(False, "", "Method not allowed")
End Select

' Get all tasks
Sub GetAllTasks()
    Dim conn, rs, sql
    
    On Error Resume Next
    Set conn = GetDBConnection()
    
    sql = "SELECT Id, Title, Description, DueDate, IsDone, CreatedAt, UpdatedAt " & _
          "FROM Tasks ORDER BY CreatedAt DESC"
    
    Set rs = conn.Execute(sql)
    
    If Err.Number <> 0 Then
        Call SendJSONResponse(False, "", "Error retrieving tasks: " & Err.Description)
    End If
    
    Dim json
    json = RecordsetToJSON(rs)
    
    Call CloseDB(conn, rs)
    Call SendJSONResponse(True, json, "")
End Sub

' Get task by ID
Sub GetTaskById(taskId)
    Dim conn, rs, sql
    
    On Error Resume Next
    Set conn = GetDBConnection()
    
    sql = "SELECT Id, Title, Description, DueDate, IsDone, CreatedAt, UpdatedAt " & _
          "FROM Tasks WHERE Id = " & taskId
    
    Set rs = conn.Execute(sql)
    
    If Err.Number <> 0 Then
        Call SendJSONResponse(False, "", "Error retrieving task: " & Err.Description)
    End If
    
    If rs.EOF Then
        Call CloseDB(conn, rs)
        Call SendJSONResponse(False, "", "Task with ID " & taskId & " not found")
    End If
    
    Dim json
    json = RecordToJSON(rs)
    
    Call CloseDB(conn, rs)
    Call SendJSONResponse(True, json, "")
End Sub

' Create new task
Sub CreateTask()
    Dim json, title, description, dueDate, isDone
    
    ' Read JSON from request body
    Dim requestBody
    requestBody = Request.Form
    If requestBody = "" Then
        ' Try reading from binary stream for JSON
        Dim stream
        Set stream = Server.CreateObject("ADODB.Stream")
        stream.Type = 1 ' adTypeBinary
        stream.Open
        stream.Write Request.BinaryRead(Request.TotalBytes)
        stream.Position = 0
        stream.Type = 2 ' adTypeText
        stream.Charset = "utf-8"
        requestBody = stream.ReadText
        stream.Close
        Set stream = Nothing
    End If
    
    ' Simple JSON parsing (for production, use proper JSON parser)
    title = ExtractJSONValue(requestBody, "title")
    description = ExtractJSONValue(requestBody, "description")
    dueDate = ExtractJSONValue(requestBody, "dueDate")
    isDone = ExtractJSONValue(requestBody, "isDone")
    
    ' Validation
    If Trim(title) = "" Then
        Call SendJSONResponse(False, "", "Title is required")
    End If
    
    If Len(title) > 255 Then
        Call SendJSONResponse(False, "", "Title must be less than 255 characters")
    End If
    
    Dim conn, sql
    On Error Resume Next
    Set conn = GetDBConnection()
    
    sql = "INSERT INTO Tasks (Title, Description, DueDate, IsDone, CreatedAt) VALUES (" & _
          SQLEscape(title) & ", " & _
          SQLEscape(description) & ", " & _
          ToMySQLDate(dueDate) & ", " & _
          IIf(LCase(isDone) = "true", "1", "0") & ", " & _
          "UTC_TIMESTAMP())"
    
    conn.Execute sql
    
    If Err.Number <> 0 Then
        Call CloseDB(conn, Nothing)
        Call SendJSONResponse(False, "", "Error creating task: " & Err.Description)
    End If
    
    ' Get the newly created task ID
    Dim rs
    Set rs = conn.Execute("SELECT LAST_INSERT_ID() as LastId")
    Dim newId
    newId = rs("LastId")
    
    Call CloseDB(conn, rs)
    
    ' Return the created task
    Call GetTaskById(newId)
End Sub

' Update task
Sub UpdateTask(taskId)
    Dim requestBody
    
    ' Read JSON from request body
    Dim stream
    Set stream = Server.CreateObject("ADODB.Stream")
    stream.Type = 1 ' adTypeBinary
    stream.Open
    stream.Write Request.BinaryRead(Request.TotalBytes)
    stream.Position = 0
    stream.Type = 2 ' adTypeText
    stream.Charset = "utf-8"
    requestBody = stream.ReadText
    stream.Close
    Set stream = Nothing
    
    ' Simple JSON parsing
    Dim title, description, dueDate, isDone
    title = ExtractJSONValue(requestBody, "title")
    description = ExtractJSONValue(requestBody, "description")
    dueDate = ExtractJSONValue(requestBody, "dueDate")
    isDone = ExtractJSONValue(requestBody, "isDone")
    
    ' Validation
    If Trim(title) = "" Then
        Call SendJSONResponse(False, "", "Title is required")
    End If
    
    Dim conn, sql
    On Error Resume Next
    Set conn = GetDBConnection()
    
    ' Check if task exists
    Dim rs
    Set rs = conn.Execute("SELECT Id FROM Tasks WHERE Id = " & taskId)
    If rs.EOF Then
        Call CloseDB(conn, rs)
        Call SendJSONResponse(False, "", "Task with ID " & taskId & " not found")
    End If
    rs.Close
    
    sql = "UPDATE Tasks SET " & _
          "Title = " & SQLEscape(title) & ", " & _
          "Description = " & SQLEscape(description) & ", " & _
          "DueDate = " & ToMySQLDate(dueDate) & ", " & _
          "IsDone = " & IIf(LCase(isDone) = "true", "1", "0") & ", " & _
          "UpdatedAt = UTC_TIMESTAMP() " & _
          "WHERE Id = " & taskId
    
    conn.Execute sql
    
    If Err.Number <> 0 Then
        Call CloseDB(conn, Nothing)
        Call SendJSONResponse(False, "", "Error updating task: " & Err.Description)
    End If
    
    Call CloseDB(conn, Nothing)
    
    Response.ContentType = "application/json"
    Response.Write "{""success"": true}"
    Response.End
End Sub

' Delete task
Sub DeleteTask(taskId)
    Dim conn, sql
    
    On Error Resume Next
    Set conn = GetDBConnection()
    
    ' Check if task exists
    Dim rs
    Set rs = conn.Execute("SELECT Id FROM Tasks WHERE Id = " & taskId)
    If rs.EOF Then
        Call CloseDB(conn, rs)
        Call SendJSONResponse(False, "", "Task with ID " & taskId & " not found")
    End If
    rs.Close
    
    sql = "DELETE FROM Tasks WHERE Id = " & taskId
    conn.Execute sql
    
    If Err.Number <> 0 Then
        Call CloseDB(conn, Nothing)
        Call SendJSONResponse(False, "", "Error deleting task: " & Err.Description)
    End If
    
    Call CloseDB(conn, Nothing)
    
    Response.ContentType = "application/json"
    Response.Write "{""success"": true}"
    Response.End
End Sub

' Helper function to extract JSON values (simple implementation)
Function ExtractJSONValue(jsonStr, key)
    Dim pattern, regex, matches
    pattern = """" & key & """\s*:\s*""?([^"",}\]]+)""?"
    
    Set regex = New RegExp
    regex.Pattern = pattern
    regex.IgnoreCase = True
    regex.Global = False
    
    Set matches = regex.Execute(jsonStr)
    
    If matches.Count > 0 Then
        ExtractJSONValue = matches(0).SubMatches(0)
    Else
        ExtractJSONValue = ""
    End If
    
    Set regex = Nothing
End Function
%>
