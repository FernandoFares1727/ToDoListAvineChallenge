<%
' SQL String escape to prevent injection
Function SQLEscape(str)
    If IsNull(str) Or str = "" Then
        SQLEscape = "NULL"
    Else
        SQLEscape = "'" & Replace(str, "'", "''") & "'"
    End If
End Function

' HTML Encode for output
Function HTMLEncode(str)
    If IsNull(str) Or str = "" Then
        HTMLEncode = ""
    Else
        HTMLEncode = Server.HTMLEncode(str)
    End If
End Function

' Convert VBScript date to MySQL format
Function ToMySQLDate(dt)
    If IsNull(dt) Or dt = "" Then
        ToMySQLDate = "NULL"
    Else
        ToMySQLDate = "'" & Year(dt) & "-" & Right("0" & Month(dt), 2) & "-" & Right("0" & Day(dt), 2) & "'"
    End If
End Function

' Convert MySQL datetime to display format
Function FormatDisplayDate(mysqlDate)
    If IsNull(mysqlDate) Or mysqlDate = "" Then
        FormatDisplayDate = ""
    Else
        FormatDisplayDate = FormatDateTime(mysqlDate, 2)
    End If
End Function

' JSON Response Helper
Sub SendJSONResponse(success, data, message)
    Response.ContentType = "application/json"
    Response.Charset = "utf-8"
    
    Dim json
    If success Then
        json = "{""success"": true, ""data"": " & data & "}"
    Else
        json = "{""success"": false, ""message"": """ & Replace(message, """", "\""") & """}"
    End If
    
    Response.Write json
    Response.End
End Sub

' Convert Recordset to JSON Array
Function RecordsetToJSON(rs)
    If rs.EOF Then
        RecordsetToJSON = "[]"
        Exit Function
    End If
    
    Dim json, first
    json = "["
    first = True
    
    Do While Not rs.EOF
        If Not first Then json = json & ","
        json = json & "{"
        json = json & """id"":" & rs("Id") & ","
        json = json & """title"":" & """" & Replace(rs("Title"), """", "\""") & ""","
        json = json & """description"":" & """" & Replace(rs("Description"), """", "\""") & ""","
        json = json & """dueDate"":" & """" & rs("DueDate") & ""","
        json = json & """isDone"":" & LCase(CStr(rs("IsDone"))) & ","
        json = json & """createdAt"":" & """" & rs("CreatedAt") & ""","
        json = json & """updatedAt"":" & IIf(IsNull(rs("UpdatedAt")), "null", """" & rs("UpdatedAt") & """")
        json = json & "}"
        first = False
        rs.MoveNext
    Loop
    
    json = json & "]"
    RecordsetToJSON = json
End Function

' Convert Single Record to JSON Object
Function RecordToJSON(rs)
    Dim json
    json = "{"
    json = json & """id"":" & rs("Id") & ","
    json = json & """title"":" & """" & Replace(rs("Title"), """", "\""") & ""","
    json = json & """description"":" & """" & Replace(rs("Description"), """", "\""") & ""","
    json = json & """dueDate"":" & """" & rs("DueDate") & ""","
    json = json & """isDone"":" & LCase(CStr(rs("IsDone"))) & ","
    json = json & """createdAt"":" & """" & rs("CreatedAt") & ""","
    json = json & """updatedAt"":" & IIf(IsNull(rs("UpdatedAt")), "null", """" & rs("UpdatedAt") & """")
    json = json & "}"
    RecordToJSON = json
End Function
%>
