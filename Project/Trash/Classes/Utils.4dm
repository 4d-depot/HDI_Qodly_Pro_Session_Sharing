shared singleton Class constructor()
	
exposed Function rateWarehouse($id : Real; $rating : Text)
	
	var $warehouse:=ds:C1482.WareHouse.get($id)
	
	$warehouse.rating:=$rating
	
	$warehouse.save()
	
	return $warehouse