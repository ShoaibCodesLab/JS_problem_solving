function newPrice(currentPrice, discount) {
    let discountamout = currentPrice * (discount /100);
    let discountPrice = currentPrice - discountamout;
    return discountPrice;
}
