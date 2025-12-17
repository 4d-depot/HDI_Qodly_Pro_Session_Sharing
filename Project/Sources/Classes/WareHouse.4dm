Class extends DataClass



exposed Function getWarehouseById($id : Real) : cs:C1710.WareHouseEntity
	
	var $warehouse : cs:C1710.WareHouseEntity
	
	$warehouse:=This:C1470.get($id)
	
	return $warehouse
	
	
exposed Function rate($id : Real; $rating : Text)
	
	var $warehouse:=ds:C1482.WareHouse.get($id)
	
	$warehouse.rating:=$rating
	
	$warehouse.save()
	
	Form:C1466.warehouses:=ds:C1482.WareHouse.all()
	
	return $warehouse
	
	
	