Class extends Entity



exposed Function get starRating() : Text
	var $rating:=""
	
	For ($i; 0; Num:C11(This:C1470.rating)-1)
		$rating+="⭐️"
	End for 
	
	return $rating
	