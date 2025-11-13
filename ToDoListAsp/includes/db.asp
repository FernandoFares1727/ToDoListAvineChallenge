<%
' Database Connection Helper
Function GetDBConnection()
    On Error Resume Next
    Dim conn
    Set conn = Server.CreateObject("ADODB.Connection")
    conn.Open DB_CONNECTION_STRING
    
    If Err.Number <> 0 Then
        Response.Write "Database connection error: " & Err.Description
        Response.End
    End If
    
    Set GetDBConnection = conn
End Function

' Close and cleanup database objects
Sub CloseDB(conn, rs)
    On Error Resume Next
    If IsObject(rs) Then
        If rs.State = 1 Then rs.Close
        Set rs = Nothing
    End If
    If IsObject(conn) Then
        If conn.State = 1 Then conn.Close
        Set conn = Nothing
    End If
End Sub

' Execute query and return recordset
Function ExecuteQuery(sql)
    Dim conn, rs
    Set conn = GetDBConnection()
    Set rs = conn.Execute(sql)
    Set ExecuteQuery = rs
End Function

' Execute non-query command
Function ExecuteNonQuery(sql)
    Dim conn
    Set conn = GetDBConnection()
    conn.Execute sql
    Call CloseDB(conn, Nothing)
    ExecuteNonQuery = True
End Function
%>
