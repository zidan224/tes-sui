module example::marketplace {
    /// Dummy struct NFT agar kode bisa dibuild tanpa dependensi eksternal
    struct MyNFT has key, store {
        id: u64,
        name: vector<u8>,
    }
    use sui::object::{Self, UID};
    use sui::transfer;
    use sui::tx_context::{Self, TxContext};
    // use example::nft::MyNFT; // Komentar karena sudah didefinisikan di sini

    /// Representasi sebuah listing (daftar penjualan) NFT di pasar.
    struct Listing has key, store {
        id: UID,
        nft: MyNFT,
        price: u64,
        seller: address,
    }

    /// Fungsi untuk membuat listing NFT untuk dijual.
    public fun list_for_sale(nft: MyNFT, price: u64, ctx: &mut TxContext): Listing {
        Listing {
            id: object::new(ctx),
            nft,
            price,
            seller: tx_context::sender(ctx),
        }
    }

    /// Fungsi untuk membeli NFT dari listing yang ada.
    /// CATATAN: Logika transfer pembayaran (misalnya, menggunakan coin module Sui)
    /// tidak disertakan di sini, hanya transfer NFT.
    public fun buy(listing: Listing, ctx: &mut TxContext) {
        let buyer = tx_context::sender(ctx);

        // Pastikan pembeli bukan penjual.
        assert!(buyer != listing.seller, 101); // Error code 101: Buyer cannot be the seller

        // Transfer NFT ke pembeli.
        transfer::public_transfer(listing.nft, buyer);

        // Transfer payment logic would go here (e.g., using Sui's coin module)
    }
}