#!/usr/bin/env node
import 'dotenv/config';
import React from 'react';
import {render} from 'ink';
import App from './app.js';
import {QueryClient, QueryClientProvider} from '@tanstack/react-query';
const queryClient = new QueryClient();

// const cli = meow(
// 	`
// 	Usage
// 	  $ shutup-yt

// 	Examples
// 	  $ shutup-yt --name=Jane
// 	  Hello, Jane
// `,
// 	{
// 		importMeta: import.meta,
// 		flags: {
// 			name: {
// 				type: 'string',
// 			},
// 		},
// 	},
// );

render(
	<QueryClientProvider client={queryClient}>
		<App />
	</QueryClientProvider>,
);
