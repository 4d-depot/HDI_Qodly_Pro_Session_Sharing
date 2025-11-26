shared singleton Class constructor()
	
exposed Function rateWarehouse($index : Real; $rating : Real)
	
	$warehouse:=cs:C1710.WareHouse.get($index)
	
	$warehouse.rating:=$rating
	
	$warehouse.save()