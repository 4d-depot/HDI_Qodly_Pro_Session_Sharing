//%attributes = {"executedOnServer":true}

// In Client Server:
// ----------------
// This method is executed on the server because the session object is on the server
// The Session object is Null on the client
//

#DECLARE() : Text


return Session:C1714.createOTP(60)
