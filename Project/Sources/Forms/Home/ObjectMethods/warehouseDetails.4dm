Case of 
	: (Form event code:C388=On Load:K2:1)
		
		ds:C1482.authentify("viewDetails")
		
		Form:C1466.otp:=ds:C1482.getOTP()
		
		Form:C1466.url:="http://localhost/$lib/renderer/?w=warehouses&$4DSID="+Form:C1466.otp
		
		
		WA OPEN URL:C1020(warehouseDetails; Form:C1466.url)
		
		var $context:=ds:C1482.WareHouse
		
		WA SET CONTEXT:C1848(warehouseDetails; $context)
		
End case 