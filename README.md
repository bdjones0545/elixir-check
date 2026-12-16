# Check an Elixir download

Use Node.js 20 or later. Download the archive and manifest from the same [Elixir release](https://github.com/bdjones0545/elixir-releases/releases). In the directory with both files, install [elixir-check from npm](https://www.npmjs.com/package/elixir-check) and run it.

```sh
npm install elixir-check@0.1.0
npx --no-install elixir-check elixir-v0.4.2-alpha.tar.gz elixir-v0.4.2-alpha.manifest.json
```

You can also [download the checker and its checksum from GitHub](https://github.com/bdjones0545/elixir-check/releases/tag/v0.1.0). If you cloned this repository, run `node check.mjs ARCHIVE MANIFEST`.

The checker reads the files locally and compares the release name, required Node.js version, byte count and SHA-256 digest. It never extracts the archive or runs its contents. A match confirms agreement with the manifest. It cannot establish publisher identity.

If the check passes, follow the [installation guide](https://agentdoctormd.com/install?utm_source=github&utm_medium=readme&utm_campaign=elixir-check). Run `npm run doctor` inside the installed directory to check the agent setup. [Compare plans](https://agentdoctormd.com/pricing?utm_source=github&utm_medium=readme&utm_campaign=elixir-check) if you need automatic recovery or more than one protected agent.

Run the offline tests with `node --test check.test.mjs`.

## License

[Apache License 2.0](LICENSE) · [Notice](NOTICE)
