Case of 
	: (Form event code:C388=On Load:K2:1)
		LISTBOX SELECT ROW:C912(*; "warehouseList"; 1)
		
	: (Form event code:C388=On Clicked:K2:4)
	: (Form event code:C388=On Selection Change:K2:29)
		
		var $result : Variant
		
		
		WA EXECUTE JAVASCRIPT FUNCTION:C1043(*; "warehouseDetails"; "Qodly.setSource"; $result; "warehouseId"; Form:C1466.WareHouse.ID)
		
End case 