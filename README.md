# unigit

A universal git repository cloning tool that works with any git provider via SSH.

## What is unigit?

`unigit` is a simple command-line tool that clones git repositories using SSH, making it compatible with any git hosting provider that supports SSH access. Unlike other popular tools like [degit](https://github.com/Rich-Harris/degit) or [gitpick](https://github.com/nrjdalal/gitpick), `unigit` doesn't rely on specific platform APIs, making it truly universal.

## Why unigit?

### The Problem

Most git cloning tools are optimized for popular platforms like GitHub and GitLab, using their specific APIs for fast downloads. However, these tools often fail when working with:

- Self-hosted git servers
- Lesser-known git hosting providers
- Internal corporate repositories
- Custom git implementations

### The Solution

`unigit` takes a different approach by using standard SSH git cloning. This makes it slower but more universal - it works anywhere SSH git access is available.

## ⚠️ Important: When to Use unigit

**This tool is NOT a replacement for degit, gitpick, or similar tools.** Here's when to use each:

### Use degit/gitpick when:

- Cloning from GitHub, GitLab, or Bitbucket
- You want the fastest possible download

### Use unigit when:

- Cloning from unsupported git providers
- Working with self-hosted git servers
- You need a universal fallback option
- The other tools don't work for your use case

## Installation

```bash
npm install -g unigit
```

## Usage

### Basic Usage

```bash
# Clone from a full SSH URL
unigit git@example.com:user/repo
```

### Command Line Options

```bash
unigit [repository] [destination] [options]

Options:
  -p, --path <path>        Clone a specific subdirectory
  -b, --branch <name>      Clone on a specific branch
  -d, --destination <dir>  Specify destination directory
  -h, --help              Show help
```

## Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

## License

ISC License - see the [LICENSE](LICENSE) file for details.

## Acknowledgments

- Inspired by [degit](https://github.com/Rich-Harris/degit) and [gitpick](https://github.com/nrjdalal/gitpick)
- Built with Node.js and TypeScript
