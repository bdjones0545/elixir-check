# Check an Elixir download

Before you install [AgentDoctorMD Elixir v0.6.0](https://github.com/bdjones0545/elixir-releases/releases/tag/v0.6.0), download the [archive](https://github.com/bdjones0545/elixir-releases/releases/download/v0.6.0/elixir-v0.6.0.tar.gz) and [manifest](https://github.com/bdjones0545/elixir-releases/releases/download/v0.6.0/elixir-v0.6.0.manifest.json). With Node.js 20 or later, run these commands in the directory containing both files.

```sh
npm install elixir-check@0.1.1
npx --no-install elixir-check elixir-v0.6.0.tar.gz elixir-v0.6.0.manifest.json
```

For another Elixir version, use the archive and manifest from the same [release](https://github.com/bdjones0545/elixir-releases/releases). You can also [download the checker and its checksum from GitHub](https://github.com/bdjones0545/elixir-check/releases/tag/v0.1.1). If you cloned this repository, run `node check.mjs ARCHIVE MANIFEST`.

The checker reads the files locally and compares the release name, required Node.js version, byte count and SHA-256 digest. It never extracts the archive or runs its contents. A match confirms agreement with the manifest. It cannot establish publisher identity.

Stop if the check fails. If it passes, follow the [installation guide](https://agentdoctormd.com/install?utm_source=github&utm_medium=readme&utm_campaign=elixir-check) and run `npm run doctor` inside the installed directory.

Elixir v0.6.0 adds a [read-only fleet console](https://github.com/bdjones0545/elixir-releases#monitor-workforcio-and-hermes) for Workforcio and Hermes. Use it to review gateway status, scheduled jobs and recent alerts. [Compare recovery plans](https://agentdoctormd.com/pricing?utm_source=github&utm_medium=readme&utm_campaign=elixir-check) if you need automatic recovery or more than one protected agent.

Run the offline tests with `node --test check.test.mjs`.

## License

[Apache License 2.0](LICENSE) · [Notice](NOTICE)
