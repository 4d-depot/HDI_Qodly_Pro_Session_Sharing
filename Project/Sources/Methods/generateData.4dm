//%attributes = {}
var $jsonText : Text
var $warehouses; $result : Collection
var $warehouse; $newWarehouse : Object

// empty out the table before filling
ds:C1482.WareHouse.all().drop()

$jsonText:=Folder:C1567(fk resources folder:K87:11).file("warehouses.json").getText("UTF-8")
$warehouses:=JSON Parse:C1218($jsonText)
$result:=New collection:C1472()

For each ($warehouse; $warehouses)
	$newWarehouse:=New object:C1471()
	$newWarehouse.name:=$warehouse.name
	$newWarehouse.street:=$warehouse.street
	$newWarehouse.latitude:=$warehouse.latitude
	$newWarehouse.longitude:=$warehouse.longitude
	$newWarehouse.category:=$warehouse.category
	$newWarehouse.capacity:=$warehouse.capacity
	
	$newWarehouse.rating:=Random:C100%6
	
	$result.push($newWarehouse)
End for each 

For each ($warehouse; $result)
	var $entity:=ds:C1482.WareHouse.new()
	$entity.name:=$warehouse.name
	$entity.street:=$warehouse.street
	$entity.latitude:=$warehouse.latitude
	$entity.longitude:=$warehouse.longitude
	$entity.category:=$warehouse.category
	$entity.capacity:=$warehouse.capacity
	$entity.rating:=$warehouse.rating
	$entity.save()
End for each 