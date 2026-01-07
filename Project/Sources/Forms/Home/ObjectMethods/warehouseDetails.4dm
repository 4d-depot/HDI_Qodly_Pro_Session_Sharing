var $otp : Text
var $url : Text
var $context : Variant

Case of 
	: (Form event code:C388=On Load:K2:1)
		authentify("viewDetails")
		$otp:=getOTP
		$url:="http://localhost/$lib/renderer/?w=warehouses&$4DSID="+$otp
		WA OPEN URL:C1020(warehouseDetails; $url)
		$context:=ds:C1482.WareHouse
		WA SET CONTEXT:C1848(warehouseDetails; $context)
End case 