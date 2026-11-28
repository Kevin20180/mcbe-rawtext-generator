# MCBE RawText Generator

A simple CLI tool to convert text into Minecraft Bedrock Edition RawText JSON.

Easily combine regular text and translation keys to generate `rawtext` structures.

## Features

- Convert regular text into RawText JSON.
- Automatically recognize translation keys.
- Combine regular text and translations in a single input.
- Generate JSON compatible with Minecraft Bedrock Edition.

## Examples

**Regular text**

Input:
```text
Hello, Minecraft!
```

Output:
```json
{"rawtext":[{"text":"Hello, Minecraft!"}]}
```

**Translation keys**

Use `%` followed by a translation key to insert a translated string.

Input:
```text
Item: %item.diamond.name x16
```

Output:
```json
{"rawtext":[{"text":"Item: "},{"translate":"item.diamond.name"},{"text":" x16"}]}
```

## Installation

### Requirements

- Node.js 22
- npm

1. Clone this repository:

```sh
git clone https://github.com/Kevin20180/mcbe-rawtext-generator.git
cd mcbe-rawtext-generator
```

2. Install dependencies:

```sh
npm install
```

3. Build the project:

```sh
npm run build
```

## Usage

Run the CLI:

```sh
npm run cli
```

Enter the text you want to convert and the tool will generate the corresponding RawText JSON.

## License

See [LICENSE](LICENSE) for details.