
import type { SupplierHotelResponse } from '../src/hotel/suppliers.js';


export const mockData: Record<string, SupplierHotelResponse[]> = {
    supplierA: [
        { hotelId: 'a1', name: 'Holtin', price: 6000, city: 'delhi', commissionPct: 10 },
        { hotelId: 'a2', name: 'Radison', price: 5900, city: 'delhi', commissionPct: 13 },
        { hotelId: 'a3', name: 'Taj Palace', price: 7800, city: 'delhi', commissionPct: 15 },
        { hotelId: 'a4', name: 'The Grand', price: 4500, city: 'delhi', commissionPct: 12 },
        { hotelId: 'a5', name: 'Holtin', price: 6200, city: 'delhi', commissionPct: 11 },

        { hotelId: 'a6', name: 'Harbor Inn', price: 6200, city: 'mumbai', commissionPct: 12 },
        { hotelId: 'a7', name: 'Bay Suites', price: 4900, city: 'mumbai', commissionPct: 14 },
        { hotelId: 'a8', name: 'Sea View Hotel', price: 3500, city: 'mumbai', commissionPct: 10 },
        { hotelId: 'a9', name: 'Harbor Inn', price: 7200, city: 'mumbai', commissionPct: 13 },
        { hotelId: 'a10', name: 'City Comfort', price: 1800, city: 'mumbai', commissionPct: 9 },

        { hotelId: 'a11', name: 'Royal Orchid', price: 5500, city: 'bangalore', commissionPct: 12 },
        { hotelId: 'a12', name: 'Green Park', price: 3200, city: 'bangalore', commissionPct: 10 },
        { hotelId: 'a13', name: 'Royal Orchid', price: 6800, city: 'bangalore', commissionPct: 15 },
        { hotelId: 'a14', name: 'Budget Stay', price: 1200, city: 'bangalore', commissionPct: 8 },

        { hotelId: 'a15', name: 'Lake Palace', price: 8000, city: 'udaipur', commissionPct: 16 },
        { hotelId: 'a16', name: 'Lake Palace', price: 6500, city: 'udaipur', commissionPct: 13 },
        { hotelId: 'a17', name: 'Hotel Sunrise', price: 2800, city: 'udaipur', commissionPct: 10 },

        { hotelId: 'a18', name: 'Grand Hyatt', price: 7500, city: 'hyderabad', commissionPct: 14 },
        { hotelId: 'a19', name: 'Pearl Residency', price: 2200, city: 'hyderabad', commissionPct: 9 },
        { hotelId: 'a20', name: 'Grand Hyatt', price: 5800, city: 'hyderabad', commissionPct: 12 },

        { hotelId: 'a21', name: 'The Park', price: 4200, city: 'chennai', commissionPct: 11 },
        { hotelId: 'a22', name: 'Coastal Inn', price: 1500, city: 'chennai', commissionPct: 8 },
        { hotelId: 'a23', name: 'The Park', price: 7000, city: 'chennai', commissionPct: 15 },

        { hotelId: 'a24', name: 'Holtin', price: 5300, city: 'delhi', commissionPct: 12 },
        { hotelId: 'a25', name: 'Harbor Inn', price: 6100, city: 'mumbai', commissionPct: 11 }
    ],
    supplierB: [
        { hotelId: 'b1', name: 'Holtin', price: 5340, city: 'delhi', commissionPct: 20 },
        { hotelId: 'b2', name: 'Radison', price: 6200, city: 'delhi', commissionPct: 9 },
        { hotelId: 'b3', name: 'Taj Palace', price: 7500, city: 'delhi', commissionPct: 18 },
        { hotelId: 'b4', name: 'The Grand', price: 3900, city: 'delhi', commissionPct: 11 },
        { hotelId: 'b5', name: 'Holtin', price: 5700, city: 'delhi', commissionPct: 16 },

        { hotelId: 'b6', name: 'Bay Suites', price: 4900, city: 'mumbai', commissionPct: 15 },
        { hotelId: 'b7', name: 'Harbor Inn', price: 6800, city: 'mumbai', commissionPct: 12 },
        { hotelId: 'b8', name: 'Sea View Hotel', price: 2500, city: 'mumbai', commissionPct: 10 },
        { hotelId: 'b9', name: 'Bay Suites', price: 5200, city: 'mumbai', commissionPct: 17 },
        { hotelId: 'b10', name: 'City Comfort', price: 1000, city: 'mumbai', commissionPct: 8 },

        { hotelId: 'b11', name: 'Royal Orchid', price: 6000, city: 'bangalore', commissionPct: 14 },
        { hotelId: 'b12', name: 'Green Park', price: 2800, city: 'bangalore', commissionPct: 11 },
        { hotelId: 'b13', name: 'Budget Stay', price: 1500, city: 'bangalore', commissionPct: 9 },
        { hotelId: 'b14', name: 'Royal Orchid', price: 7200, city: 'bangalore', commissionPct: 16 },

        { hotelId: 'b15', name: 'Lake Palace', price: 7800, city: 'udaipur', commissionPct: 18 },
        { hotelId: 'b16', name: 'Hotel Sunrise', price: 3200, city: 'udaipur', commissionPct: 12 },
        { hotelId: 'b17', name: 'Lake Palace', price: 6900, city: 'udaipur', commissionPct: 15 },

        { hotelId: 'b18', name: 'Grand Hyatt', price: 8000, city: 'hyderabad', commissionPct: 17 },
        { hotelId: 'b19', name: 'Pearl Residency', price: 1800, city: 'hyderabad', commissionPct: 9 },
        { hotelId: 'b20', name: 'Grand Hyatt', price: 6200, city: 'hyderabad', commissionPct: 14 },

        { hotelId: 'b21', name: 'The Park', price: 4800, city: 'chennai', commissionPct: 12 },
        { hotelId: 'b22', name: 'Coastal Inn', price: 1300, city: 'chennai', commissionPct: 8 },
        { hotelId: 'b23', name: 'The Park', price: 7500, city: 'chennai', commissionPct: 16 },

        { hotelId: 'b24', name: 'Holtin', price: 5100, city: 'delhi', commissionPct: 18 },
        { hotelId: 'b25', name: 'Bay Suites', price: 4600, city: 'mumbai', commissionPct: 13 }
    ]
};