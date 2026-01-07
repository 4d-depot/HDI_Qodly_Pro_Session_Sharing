Case of 
	: (Form event code:C388=On Load:K2:1)
		authentify("viewDetails")
		var $otp:=getOTP
		var $url:="http://localhost/$lib/renderer/?w=warehouses&$4DSID="+$otp
		WA OPEN URL:C1020(warehouseDetails; $url)
		var $context:=ds:C1482.WareHouse
		WA SET CONTEXT:C1848(warehouseDetails; $context)
End case 