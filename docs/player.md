# Local player

The local Rust server serves `player/web/player.html`. It provides Rust WebAssembly decoding, progressive SCI delivery, synchronized audio, seeking and normal playback controls. Browser integration tests exercise the player.

Player sources, server, tests and benchmarks live under `player/`. The server executable is `weft-player`. Build its decoder and shared assets before starting the server:

```sh
rustup target add wasm32-unknown-unknown
npm ci --prefix player
npm run build --prefix player
cargo run -p weft-player --release --locked
```

See [Contributing](../CONTRIBUTING.md) for the full test commands.
