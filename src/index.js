#!/usr/bin/env node
import { Command } from "commander";
import chalk from "chalk";
import ora from "ora";
import { fetchMovies } from "./services/tmdbService.js";


const program = new Command();

program
  .name("tmdb-app")
  .description("Fetch movie trends from the terminal")
  .requiredOption("-t, --type <type>", "Type of movies: playing, popular, top, upcoming")
  .action(async (options) => {
    const spinner = ora("Contacting the cinema archives...").start();

    try {
        const movies = await fetchMovies(options.type);
        spinner.stop();


        console.log(chalk.bold.bgBlue(`\n 📽️ ${options.type.toUpperCase()} MOVIES \n`));

        movies.slice(0, 10).forEach((movie, i) => {
            console.log(`${chalk.yellow(i + 1 + '.')} ${chalk.bold(movie.title)}`);
            console.log(chalk.gray(`   ⭐ Rating: ${movie.vote_average} | 📅 Release: ${movie.release_date}`));
            console.log(`   ${movie.overview.substring(0, 100)}...\n`);
        });
    } catch (error) {
        spinner.fail(chalk.red(error.message));
    }
  })

  program.parse()