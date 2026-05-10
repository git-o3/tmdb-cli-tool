# TMDB CLI Tool

A terminal tool for browsing cinema trends in real time. Fetches popular, top-rated, now playing, and upcoming movies directly from The Movie Database (TMDB) API with color-coded output and a live loading spinner.

## Tech Stack

| Layer | Technology |
|---|---|
| Runtime | Node.js (ES Modules) |
| CLI Framework | Commander.js |
| API Client | Axios |
| Terminal UI | Chalk + Ora |
| Environment | dotenv |

## Features

- **Four Movie Categories** — browse `playing`, `popular`, `top`, and `upcoming` films
- **High-Density Output** — ratings, release dates, and plot summaries at a glance
- **Spinner Feedback** — live loading indicator while contacting the TMDB API
- **Graceful Error Handling** — clear error messages for invalid types or API failures
- **Clean Architecture** — API logic isolated from CLI and display layers

## Installation

**1. Clone the repository:**
```bash
git clone https://github.com/git-o3/tmdb-cli-tool.git
cd tmdb-cli-tool
```

**2. Install dependencies:**
```bash
npm install
```

**3. Get a TMDB API key:**

Go to [https://www.themoviedb.org/settings/api](https://www.themoviedb.org/settings/api), create a free account, and generate an API key.

**4. Configure environment variables:**

Create a `.env` file in the root directory:

```env
TMDB_API_KEY=your_api_key_here
BASE_URL=https://api.themoviedb.org/3/movie
```

**5. Link the CLI globally:**
```bash
npm link
```

After linking, the `tmdb-app` command is available anywhere on your machine.

## Usage

```bash
tmdb-app --type <category>
```

### Categories

| Flag value | Description |
|---|---|
| `playing` | Movies currently in theaters |
| `popular` | Most popular movies right now |
| `top` | Top-rated movies of all time |
| `upcoming` | Movies releasing soon |

### Examples

```bash
# Movies currently in theaters
tmdb-app --type playing

# Most popular movies right now
tmdb-app --type popular

# Top-rated movies of all time
tmdb-app --type top

# Upcoming releases
tmdb-app --type upcoming

# Short flag
tmdb-app -t upcoming
```

### Sample Output

```
 📽️ TOP MOVIES

1. The Shawshank Redemption
   ⭐ Rating: 8.7 | 📅 Release: 1994-09-23
   Two imprisoned men bond over a number of years, finding solace and eventual...

2. The Godfather
   ⭐ Rating: 8.7 | 📅 Release: 1972-03-14
   Spanning the years 1945 to 1955, a chronicle of the fictional Italian-America...
```

### Options

| Flag | Description |
|---|---|
| `-t, --type <type>` | Required. Movie category to fetch |
| `-h, --help` | Display the help menu |
| `-V, --version` | Display the current version |

## How It Works

The CLI maps your `--type` input to a TMDB endpoint:

| Input | TMDB Endpoint |
|---|---|
| `playing` | `/movie/now_playing` |
| `popular` | `/movie/popular` |
| `top` | `/movie/top_rated` |
| `upcoming` | `/movie/upcoming` |

Results are fetched via Axios, sorted by TMDB's default ranking, and the top 10 are displayed with title, rating, release date, and a trimmed plot summary.

## Requirements

- Node.js v18+
- Free TMDB API key

## License

ISC


Project URL: https://roadmap.sh/projects/tmdb-cli