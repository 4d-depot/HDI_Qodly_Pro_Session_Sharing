Case of 
	: (Form event code:C388=On Load:K2:1)
		
		
		WA OPEN URL:C1020(warehouseDetails; "http://localhost/$lib/renderer/?w=warehouses")
		
		var $context:=ds:C1482.WareHouse
		
		WA SET CONTEXT:C1848(warehouseDetails; $context)
		
End case 