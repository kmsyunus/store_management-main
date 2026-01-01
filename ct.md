saya mau tampilan setiap halaman sama, tampilan yang modern, tambahkan di tabel pengurut untuk masing masing data dalam tabel, lalu tambahkan juga pencari, rapikan semua tampilan, jangan ada yang dibeda bedakan, pastikan semua terlihat setema, dari tabel, tombol dan lainnya..
login tidak perlu pakai sidebar
berikut halaman halaman yang perlu diubah :
account
employee
warehouse
supplier
costumer
payment-method
stuff
stuff-brand
stuff-category
stuff-purchase
imei-sn
stuff-discount
order-discount
stock
order
dashboard
login


yang perlu diperbaiki sistemnya :
1. stuff
untuk stuff ini, saya mau supaya beberapa yang ada relasinya, bisa dipilih saja, jadi tidak perlu input manual saat menambahkan data, pilih api yang kemungkinan cocok untuk formnya.
api : 
get stuff : {{baseURL}}/stuffs
output : 
{
    "status": 200,
    "data": [
        {
            "stuff_id": 1,
            "stuff_name": "STUFF A.",
            "stuff_category_name": "CATEGORY A3",
            "stuff_brand_name": "BRAND A33",
            "supplier_name": "SUPPLIER A444",
            "stuff_code": "CODE A",
            "stuff_sku": "SKU A",
            "stuff_variant": "VARIANT A",
            "current_sell_price": "5000000.00",
            "barcode": "BARCODE A",
            "has_sn": false
        }
    ]
}

get stuff history : {{baseURL}}/stuff-history
output :
{
    "status": 200,
    "data": [
        {
            "employee_id": 1,
            "stuff_id": 1,
            "employee_name": "EMPLOYEE A",
            "stuff_name": "STUFF A.",
            "operation": "insert",
            "change_at": "2025-11-29T09:31:42.838Z",
            "old_data": null,
            "new_data": {
                "has_sn": false,
                "barcode": "BARCODE A",
                "stuff_id": 1,
                "stuff_sku": "SKU A",
                "stuff_code": "CODE A",
                "stuff_name": "STUFF A",
                "supplier_id": 1,
                "total_stock": null,
                "stuff_variant": "VARIANT A",
                "stuff_brand_id": 1,
                "stuff_category_id": 1,
                "current_sell_price": "5000000.00"
            }
        },
    ]
}

get list category, list brand, and list supplier : {{baseURL}}/stuff
output : 
{
    "status": 200,
    "data": {
        "stuff_category": [
            {
                "stuff_category_id": 2,
                "stuff_category_name": "CATEGORY B"
            },
        ],
        "stuff_brand": [
            {
                "stuff_brand_id": 2,
                "stuff_brand_name": "BRAND B"
            },
        ],
        "supplier": [
            {
                "supplier_id": 2,
                "supplier_name": "SUPPLIER B",
                "supplier_contact": "CONTACT B",
                "supplier_address": "JL. SUPPLIER B"
            },
        ]
    }
}

get imei and sn : {{baseURL}}/imei-sn
output : 
{
    "status": 200,
    "data": [
        {
            "stuff_information_id": 308,
            "stuff_name": "STUFF C",
            "warehouse_name": "WAREHOUSE C",
            "imei_1": "12321",
            "imei_2": "123213",
            "sn": "123213",
            "stock_status": "ready"
        },
    ]
}

get list supplier, list warehouse, list stuff for add stuff purchase : {{baseURL}}/stuff-purchase
output : 
{
    "status": 200,
    "data": {
        "supplier": [
            {
                "supplier_id": 2,
                "supplier_name": "SUPPLIER B",
                "supplier_contact": "CONTACT B",
                "supplier_address": "JL. SUPPLIER B"
            },
        ],
        "warehouse": [
            {
                "warehouse_id": 2,
                "warehouse_name": "WAREHOUSE B",
                "warehouse_address": "Jl. WAREHOUSE B"
            },
        ],
        "stuff": [
            {
                "stuff_id": 2,
                "stuff_category_id": 2,
                "stuff_brand_id": 2,
                "supplier_id": 2,
                "stuff_code": "CODE B",
                "stuff_sku": "SKU B",
                "stuff_name": "STUFF B",
                "stuff_variant": "VARIANT B",
                "current_sell_price": "4000000.00",
                "has_sn": false,
                "barcode": "BARCODE B",
                "total_stock": 100
            },
        ]
    }
}

add stuff : {{baseURL}}/stuff
key :
stuff_category_id
stuff_brand_id
supplier_id
stuff_code
stuff_sku
stuff_name
stuff_variant
current_sell_price
has_sn
barcode

get stuff by id : {{baseURL}}/stuff/1
output : 
{
    "status": 200,
    "data": {
        "stuff_id": 1,
        "stuff_category_id": 1,
        "stuff_brand_id": 1,
        "supplier_id": 1,
        "stuff_name": "STUFF A.",
        "stuff_category_name": "CATEGORY A3",
        "stuff_brand_name": "BRAND A33",
        "supplier_name": "SUPPLIER A444",
        "stuff_code": "CODE A",
        "stuff_sku": "SKU A",
        "stuff_variant": "VARIANT A",
        "barcode": "BARCODE A",
        "has_sn": false,
        "current_sell_price": "5000000.00"
    },
    "stuff_category": [
        {
            "stuff_category_id": 2,
            "stuff_category_name": "CATEGORY B"
        },
        {
            "stuff_category_id": 3,
            "stuff_category_name": "CATEGORY C"
        },
        {
            "stuff_category_id": 1,
            "stuff_category_name": "CATEGORY A3"
        },
        {
            "stuff_category_id": 4,
            "stuff_category_name": "33332"
        },
        {
            "stuff_category_id": 5,
            "stuff_category_name": "123"
        }
    ],
    "stuff_brand": [
        {
            "stuff_brand_id": 2,
            "stuff_brand_name": "BRAND B"
        },
        {
            "stuff_brand_id": 3,
            "stuff_brand_name": "BRAND C"
        },
        {
            "stuff_brand_id": 1,
            "stuff_brand_name": "BRAND A33"
        },
        {
            "stuff_brand_id": 4,
            "stuff_brand_name": "12323"
        },
        {
            "stuff_brand_id": 5,
            "stuff_brand_name": "123"
        }
    ],
    "suppleir": [
        {
            "supplier_id": 2,
            "supplier_name": "SUPPLIER B"
        },
        {
            "supplier_id": 3,
            "supplier_name": "SUPPLIER C"
        },
        {
            "supplier_id": 1,
            "supplier_name": "SUPPLIER A444"
        },
        {
            "supplier_id": 4,
            "supplier_name": "234"
        },
        {
            "supplier_id": 5,
            "supplier_name": "123"
        }
    ]
}

update stuff : {{baseURL}}/stuff/stuff_id
key :
current_sell_price
has_sn
stuff_name
stuff_sku


2. stuff-purchase
untuk stuff-purchase ini, saya mau supaya beberapa yang ada relasinya, bisa dipilih saja, jadi tidak perlu input manual saat menambahkan data, pilih api yang kemungkinan cocok untuk formnya. disini saya juga buat halaman untuk upload excel. jadi tolong perbaiki. dan tolong tambahkan halaman detail.


get stuff purchase : {{baseURL}}/stuff-purchases
output :
{
    "status": 200,
    "data": [
        {
            "stuff_purchase_id": 1,
            "supplier_id": 1,
            "employee_id": 1,
            "supplier_name": "SUPPLIER A444",
            "buy_date": "EMPLOYEE A",
            "total_price": "500000000.00"
        },
    ]
}

get stuff purchase detail : {{baseURL}}/stuff-purchase-detail/1
output : 
{
    "status": 200,
    "data": {
        "stuff_purchase_id": 1,
        "supplier_id": 1,
        "employee_id": 1,
        "warehouse_id": 1,
        "stuff_id": 1,
        "supplier_name": "SUPPLIER A444",
        "employee_name": "EMPLOYEE A",
        "warehouse_name": "WAREHOUSE A4",
        "stuff_name": "STUFF A.",
        "buy_batch": "BATCH 1",
        "buy_date": "2025-11-29",
        "quantity": 100,
        "buy_price": "5000000.00",
        "total_price": "500000000.00"
    }
}

add stuff purchase : {{baseURL}}/stuff-purchase
key :
supplier_id
warehouse_id
stuff_id
buy_date
total_price
buy_batch
quantity
buy_price

upload purchase: {{baseURL}}/upload-stuff-purchase
key : file

3. stuff-discount
untuk stuff-discount ini, saya mau supaya beberapa yang ada relasinya, bisa dipilih saja, jadi tidak perlu input manual saat menambahkan data, pilih api yang kemungkinan cocok untuk formnya. 
api : 
get stuff discounts : {{baseURL}}/stuff-discounts
output : 
{
    "status": 200,
    "data": [
        {
            "stuff_id": 1,
            "stuff_name": "STUFF A.",
            "stuff_discounts": [
                {
                    "ended_time": "2026-01-01",
                    "discount_id": 1,
                    "employee_id": 2,
                    "started_time": "2025-12-01",
                    "discount_name": "POTONGAN 5 PERSEN",
                    "discount_type": "percentage",
                    "employee_name": "EMPLOYEE B",
                    "discount_value": 5,
                    "discount_status": true
                },
                {
                    "ended_time": "2026-01-01",
                    "discount_id": 2,
                    "employee_id": 2,
                    "started_time": "2025-12-01",
                    "discount_name": "POTONGAN 2000",
                    "discount_type": "fixed",
                    "employee_name": "EMPLOYEE B",
                    "discount_value": 2000,
                    "discount_status": true
                }
            ]
        }
    ]
}

{
    "status": 200,
    "data": [
        {
            "stuff_id": 1,
            "stuff_name": "STUFF A.",
            "stuff_discounts": [
                {
                    "ended_time": "2026-01-01",
                    "discount_id": 1,
                    "employee_id": 2,
                    "started_time": "2025-12-01",
                    "discount_name": "POTONGAN 5 PERSEN",
                    "discount_type": "percentage",
                    "employee_name": "EMPLOYEE B",
                    "discount_value": 5,
                    "discount_status": true
                },
                {
                    "ended_time": "2026-01-01",
                    "discount_id": 2,
                    "employee_id": 2,
                    "started_time": "2025-12-01",
                    "discount_name": "POTONGAN 2000",
                    "discount_type": "fixed",
                    "employee_name": "EMPLOYEE B",
                    "discount_value": 2000,
                    "discount_status": true
                }
            ]
        }
    ]
}
{
    "status": 200,
    "data": [
        {
            "stuff_id": 1,
            "stuff_name": "STUFF A.",
            "stuff_discounts": [
                {
                    "ended_time": "2026-01-01",
                    "discount_id": 1,
                    "employee_id": 2,
                    "started_time": "2025-12-01",
                    "discount_name": "POTONGAN 5 PERSEN",
                    "discount_type": "percentage",
                    "employee_name": "EMPLOYEE B",
                    "discount_value": 5,
                    "discount_status": true
                },
                {
                    "ended_time": "2026-01-01",
                    "discount_id": 2,
                    "employee_id": 2,
                    "started_time": "2025-12-01",
                    "discount_name": "POTONGAN 2000",
                    "discount_type": "fixed",
                    "employee_name": "EMPLOYEE B",
                    "discount_value": 2000,
                    "discount_status": true
                }
            ]
        }
    ]
}

add stuff discount : {{baseURL}}/stuff-discount
key : 
stuff_id
discount_name
discount_type
discount_value
discount_start
discount_end
discount_status

get stuff discount by id : {{baseURL}}/stuff-discount/stuff_id
output : {
    "status": 200,
    "data": {
        "stuff_discount": {
            "stuff_id": 1,
            "stuff_name": "STUFF A.",
            "stuff_discounts": [
                {
                    "ended_time": "2026-01-01",
                    "discount_id": 1,
                    "employee_id": 2,
                    "started_time": "2025-12-01",
                    "discount_name": "POTONGAN 5 PERSEN",
                    "discount_type": "percentage",
                    "employee_name": "EMPLOYEE B",
                    "discount_value": 5,
                    "discount_status": true
                },
                {
                    "ended_time": "2026-01-01",
                    "discount_id": 2,
                    "employee_id": 2,
                    "started_time": "2025-12-01",
                    "discount_name": "POTONGAN 2000",
                    "discount_type": "fixed",
                    "employee_name": "EMPLOYEE B",
                    "discount_value": 2000,
                    "discount_status": true
                }
            ]
        },
        "stuff": [
            {
                "stuff_id": 2,
                "stuff_category_id": 2,
                "stuff_brand_id": 2,
                "supplier_id": 2,
                "stuff_code": "CODE B",
                "stuff_sku": "SKU B",
                "stuff_name": "STUFF B",
                "stuff_variant": "VARIANT B",
                "current_sell_price": "4000000.00",
                "has_sn": false,
                "barcode": "BARCODE B",
                "total_stock": 100
            },
        ]
    }
}

get list stuff for add stuff discount : {{baseURL}}/stuff-discount
output : 
{
    "status": 200,
    "data": {
        "stuff": [
            {
                "stuff_id": 2,
                "stuff_category_id": 2,
                "stuff_brand_id": 2,
                "supplier_id": 2,
                "stuff_code": "CODE B",
                "stuff_sku": "SKU B",
                "stuff_name": "STUFF B",
                "stuff_variant": "VARIANT B",
                "current_sell_price": "4000000.00",
                "has_sn": false,
                "barcode": "BARCODE B",
                "total_stock": 100
            },
        ]
    }
}

update stuff discount : {{baseURL}}/stuff-discount/discount_id
key :
discount_value
discount_type
discount_name

4. order-discount
cuma perbaiki aja, soalnya tidak mau update maupun tambah data.

get order discounts : {{baseURL}}/order-discounts
{
    "status": 200,
    "data": [
        {
            "discount_id": 2,
            "employee_id": 2,
            "employee_name": "EMPLOYEE B",
            "discount_name": "POTONGAN 2000",
            "discount_type": "fixed",
            "discount_value": "2000.00",
            "started_time": "2025-12-01",
            "ended_time": "2026-01-01",
            "discount_status": true
        },
    ]
}

add order discount : {{baseURL}}/order-discount
discount_name
discount_type
discount_value
discount_start
discount_end
discount_status

get order discounts by id : {{baseURL}}/order-discount/3
{
    "status": 200,
    "data": {
        "discount_id": 3,
        "employee_id": 2,
        "employee_name": "EMPLOYEE B",
        "discount_name": "POTONGAN 12000",
        "discount_type": "fixed",
        "discount_value": "12000.00",
        "started_time": "2025-12-01",
        "ended_time": "2026-01-01",
        "discount_status": true
    }
}

update order discount : {{baseURL}}/order-discount/discount_id
key : 
discount_name
discount_type
discount_value


5. order
untuk order ini, saya mau supaya beberapa yang ada relasinya, bisa dipilih saja, jadi tidak perlu input manual saat menambahkan data, pilih api yang kemungkinan cocok untuk formnya. 
saya mau di halaman order ini, punya semacam slide, jadi seperti 2 halaman yang bisa pindah pindah, 1 halaman untuk input kasir, satunya lagi halaman untuk menampilkan data.
selain itu, semua yang punya detail, tolong tambahkan halaman detail.

get customer order : {{baseURL}}/customer-orders
{
    "status": 200,
    "data": [
        {
            "order_id": 2,
            "customer_id": 1,
            "payment_method_id": 1,
            "employee_id": 2,
            "customer_name": "CUSTOMER A.",
            "payment_method_name": "PAYMENT A",
            "employee_name": "EMPLOYEE B",
            "order_date": "2025-12-01",
            "payment": "500000.00",
            "sub_total": "11484000.00",
            "remaining_payment": "-10984000.00"
        }
    ]
}

get customer order detail : {{baseURL}}/customer-order-detail/2
{
    "status": 200,
    "data": {
        "order_id": 2,
        "order_date": "2025-12-01",
        "employee_id": 2,
        "employee_name": "EMPLOYEE B",
        "customer_id": 1,
        "customer_name": "CUSTOMER A.",
        "customer_contact": "CONTACT A",
        "customer_address": "JL. CUSTOMER A",
        "payment_method_name": "PAYMENT A",
        "stuff_order": [
            {
                "sn": "",
                "imei_1": "161467711209636",
                "imei_2": "176155271227720",
                "barcode": "BARCODE A",
                "stuff_id": 1,
                "stuff_sku": "SKU A",
                "brand_name": "BRAND A33",
                "stuff_code": "CODE A",
                "stuff_name": "STUFF A.",
                "category_name": "CATEGORY A3",
                "stuff_variant": "VARIANT A",
                "stuff_discounts": [
                    {
                        "discount_id": 1,
                        "discount_name": "POTONGAN 5 PERSEN",
                        "discount_type": "percentage",
                        "discount_value": 5,
                        "discount_status": true
                    },
                    {
                        "discount_id": 2,
                        "discount_name": "POTONGAN 2000",
                        "discount_type": "fixed",
                        "discount_value": 2000,
                        "discount_status": true
                    }
                ]
            },
            {
                "sn": "",
                "imei_1": "557861866646655",
                "imei_2": "805576667320145",
                "barcode": "BARCODE A",
                "stuff_id": 1,
                "stuff_sku": "SKU A",
                "brand_name": "BRAND A33",
                "stuff_code": "CODE A",
                "stuff_name": "STUFF A.",
                "category_name": "CATEGORY A3",
                "stuff_variant": "VARIANT A",
                "stuff_discounts": [
                    {
                        "discount_id": 1,
                        "discount_name": "POTONGAN 5 PERSEN",
                        "discount_type": "percentage",
                        "discount_value": 5,
                        "discount_status": true
                    },
                    {
                        "discount_id": 2,
                        "discount_name": "POTONGAN 2000",
                        "discount_type": "fixed",
                        "discount_value": 2000,
                        "discount_status": true
                    }
                ]
            },
            {
                "sn": "720540502849709",
                "imei_1": "",
                "imei_2": "",
                "barcode": "BARCODE C",
                "stuff_id": 3,
                "stuff_sku": "SKU C",
                "brand_name": "BRAND C",
                "stuff_code": "CODE C",
                "stuff_name": "STUFF C",
                "category_name": "CATEGORY C",
                "stuff_variant": "VARIANT C",
                "stuff_discounts": null
            }
        ],
        "order_discounts": [
            {
                "discount_id": 3,
                "discount_name": "POTONGAN 12000",
                "discount_type": "fixed",
                "discount_value": 12000,
                "discount_status": true
            }
        ],
        "total_item_discount": "504000.00",
        "total_order_discount": "12000.00",
        "payment": "500000.00",
        "sub_total": "11484000.00",
        "remaining_payment": "-10984000.00"
    }
}

get list customer, list warehouse, list payment method, list stuff, list order discount for add customer order : {{baseURL}}/customer-order
{
    "status": 200,
    "data": {
        "customer": [
            {
                "customer_id": 3,
                "customer_name": "CUSTOMER C",
                "customer_contact": "CONTACT C",
                "customer_address": "JL. CUSTOMER C"
            },
            {
                "customer_id": 1,
                "customer_name": "CUSTOMER A.",
                "customer_contact": "CONTACT A",
                "customer_address": "JL. CUSTOMER A"
            },
        ],
        "warehouse": [
            {
                "warehouse_id": 2,
                "warehouse_name": "WAREHOUSE B",
                "warehouse_address": "Jl. WAREHOUSE B"
            },
        ],
        "stuff": [
            {
                "stuff_id": 2,
                "stuff_category_id": 2,
                "stuff_brand_id": 2,
                "supplier_id": 2,
                "stuff_code": "CODE B",
                "stuff_sku": "SKU B",
                "stuff_name": "STUFF B",
                "stuff_variant": "VARIANT B",
                "current_sell_price": "4000000.00",
                "has_sn": false,
                "barcode": "BARCODE B",
                "total_stock": 100
            },
        ],
        "payment_method": [
            {
                "payment_method_id": 1,
                "payment_method_name": "PAYMENT A"
            },
        ],
        "order_discount": [
            {
                "discount_id": 2,
                "employee_id": 2,
                "discount_name": "POTONGAN 2000",
                "discount_type": "fixed",
                "discount_value": "2000.00",
                "started_time": "2025-12-01",
                "ended_time": "2026-01-01",
                "discount_status": true
            },
        ]
    }
}

add order : {{baseURL}}/customer-order
key :
{
    "customer_id": 0,
    "warehouse_id": 0,
    "payment_method_id": 0,
    "order_date": "",
    "payment": 0,
    "items": [
        {
            "stuff_id": 0,
            "imei_1": "",
            "imei_2": "",
            "sn": "",
            "barcode": ""
        },
        {
            "stuff_id": 0,
            "imei_1": "",
            "imei_2": "",
            "sn": "",
            "barcode": ""
        },
        {
            "stuff_id": 0,
            "imei_1": "",
            "imei_2": "",
            "sn": "",
            "barcode": ""
        }
    ],
    "discounts": [
        {
            "discount_id": 0
        }
    ]
}