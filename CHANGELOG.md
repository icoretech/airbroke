# Changelog

## [1.5.1](https://github.com/icoretech/airbroke/compare/v1.5.0...v1.5.1) (2027-01-02)


### Dependencies

* update AI SDK, Better Auth, Chart.js, and Vite ([6ac9868](https://github.com/icoretech/airbroke/commit/6ac9868a5e7286c37a40804f377d96e68ff106f0))
* update dependency @microlink/react-json-view to v1.31.66 ([#2302](https://github.com/icoretech/airbroke/issues/2302)) ([48fac26](https://github.com/icoretech/airbroke/commit/48fac26221e1774235813ea0163879d7814297e9))
* update dependency @microlink/react-json-view to v1.31.67 ([#2316](https://github.com/icoretech/airbroke/issues/2316)) ([71555ac](https://github.com/icoretech/airbroke/commit/71555acede10f8376ce28f370ea02819a882525d))
* update dependency lucide-react to v1.97.0 ([#2321](https://github.com/icoretech/airbroke/issues/2321)) ([facaa03](https://github.com/icoretech/airbroke/commit/facaa03dbfa9cccd5130bcf5d63be17c16697a43))
* update dependency lucide-react to v1.98.0 ([#2322](https://github.com/icoretech/airbroke/issues/2322)) ([7aa66c0](https://github.com/icoretech/airbroke/commit/7aa66c0ceb4df3d9e63abf1e50dce3796798bb64))
* update dependency minimatch to v11.0.23 ([#2309](https://github.com/icoretech/airbroke/issues/2309)) ([761fb8f](https://github.com/icoretech/airbroke/commit/761fb8f8007637ea1de0ebe9b6e34788809fec36))
* update dependency minimatch to v11.0.26 ([#2311](https://github.com/icoretech/airbroke/issues/2311)) ([83feba7](https://github.com/icoretech/airbroke/commit/83feba7daa8aebee91ce269df319484bbb14079e))
* update dependency minimatch to v11.0.27 ([#2312](https://github.com/icoretech/airbroke/issues/2312)) ([b00a68d](https://github.com/icoretech/airbroke/commit/b00a68d80889c3ce57fba3cfd5d714d8f84b64b6))
* update dependency minimatch to v11.0.28 ([#2313](https://github.com/icoretech/airbroke/issues/2313)) ([dc6bc06](https://github.com/icoretech/airbroke/commit/dc6bc062e2dd1a7fa631a433c49dfca20be484ee))
* update dependency minimatch to v11.0.30 ([#2314](https://github.com/icoretech/airbroke/issues/2314)) ([c865970](https://github.com/icoretech/airbroke/commit/c865970cc9db5a573097c7f2832c32e54e26a524))
* update dependency minimatch to v11.0.31 ([#2317](https://github.com/icoretech/airbroke/issues/2317)) ([9d8b200](https://github.com/icoretech/airbroke/commit/9d8b2002739722ee75081abf325fa4f3ba4633a2))
* update dependency minimatch to v11.0.33 ([#2323](https://github.com/icoretech/airbroke/issues/2323)) ([17b1fc0](https://github.com/icoretech/airbroke/commit/17b1fc01953107db450cf7b11eefa304138a995c))
* update dependency tsx to v4.23.18 ([#2318](https://github.com/icoretech/airbroke/issues/2318)) ([d4cdc1c](https://github.com/icoretech/airbroke/commit/d4cdc1c1f9a6da37a8295f9f3f2b475393475e47))
* update sentry-javascript monorepo to v11.30.0 ([#2319](https://github.com/icoretech/airbroke/issues/2319)) ([cfe77c6](https://github.com/icoretech/airbroke/commit/cfe77c659cf58d9c13e6091f258600b5d34e82f6))
* update vercel ai sdk ([#2301](https://github.com/icoretech/airbroke/issues/2301)) ([43664c1](https://github.com/icoretech/airbroke/commit/43664c194dc310c1676afb5006686c2d22079296))
* update vercel ai sdk ([#2315](https://github.com/icoretech/airbroke/issues/2315)) ([a7de35a](https://github.com/icoretech/airbroke/commit/a7de35afe80e1bfd26e88a3c13aca58428d941fb))
* update vercel ai sdk ([#2320](https://github.com/icoretech/airbroke/issues/2320)) ([7d1cd33](https://github.com/icoretech/airbroke/commit/7d1cd339d1646e5eff115b90610fd7abeb583ccf))


### Documentation

* name the actions to avoid during the 1.5.0 migration ([1428bd0](https://github.com/icoretech/airbroke/commit/1428bd0c7b99f48ae95a102f110a321fff9a5485))

## [1.5.0](https://github.com/icoretech/airbroke/compare/v1.4.15...v1.5.0) (2026-12-24)


### Features

* **ui:** paginate notices and occurrences and count unresolved errors ([e251158](https://github.com/icoretech/airbroke/commit/e25115879f67b699669fd1ce1ac396e79bfefb99))


### Bug Fixes

* **auth:** enforce provider restrictions and repair blocked sign-ins ([013e01c](https://github.com/icoretech/airbroke/commit/013e01c07649bf421c15d4efbd9f450e93c527d5))
* **auth:** validate the session before reading any protected data ([58114d5](https://github.com/icoretech/airbroke/commit/58114d515ad0d97266bca68d91c3edf81ffd6c92))
* **deploy:** apply pool settings and repair the deployment templates ([c11031d](https://github.com/icoretech/airbroke/commit/c11031de09cf6f1651df5cb580307e58602be6c5))
* **intake:** store every valid event and count it once ([310f801](https://github.com/icoretech/airbroke/commit/310f80100b427302035616f275e03b26232efde0))
* **integrations:** make setup snippets and Test Zone report real results ([1db2d43](https://github.com/icoretech/airbroke/commit/1db2d4379c21b0f50f2deeb98daf0e6a58f0f087))
* **mcp:** return stable pages, exact projects and safe errors ([5fd9ca0](https://github.com/icoretech/airbroke/commit/5fd9ca0767812aeb303d033efb465cb395999687))
* **projects:** keep repository links and settings correct ([e370540](https://github.com/icoretech/airbroke/commit/e370540a97257a6ca028e1f68b80579fb18988b8))


### Dependencies

* update dependency minimatch to v11.0.22 ([#2303](https://github.com/icoretech/airbroke/issues/2303)) ([21dacff](https://github.com/icoretech/airbroke/commit/21dacff3dd3d3937b7b545ee42c9faebb58dff7f))
* update the AI SDK, Lucide, Biome, minimatch and React JSON View ([9fa6128](https://github.com/icoretech/airbroke/commit/9fa61289f28acc409c04b91dd56be48feba70bf3))


### Documentation

* describe the 1.5.0 upgrade and the supported clients ([371474e](https://github.com/icoretech/airbroke/commit/371474e7b2a9616d738992e3cfa73ebe89e6b889))


### Miscellaneous Chores

* release 1.5.0 ([deb0ec4](https://github.com/icoretech/airbroke/commit/deb0ec4e9d2662372e36db68a5cee30c801320bb))

## [1.4.15](https://github.com/icoretech/airbroke/compare/v1.4.14...v1.4.15) (2026-12-23)


### Bug Fixes

* **replay:** restrict recorded HTTP requests to public destinations ([f4a7d18](https://github.com/icoretech/airbroke/commit/f4a7d18e059eb822e2ba33e543b291ec0dc0073d))
* **test-zone:** send Node SDK events only to the configured app origin ([4234212](https://github.com/icoretech/airbroke/commit/4234212f6ff3fc92ad5fbb8bc8da0dc6dfe2c12a))


### Dependencies

* match the Zod peer extension to @ai-sdk/react 4.0.211 ([2e47dbb](https://github.com/icoretech/airbroke/commit/2e47dbb223f27b290a4cd2f826f3352e7f1b0e5d))
* update dependency @base-ui/react to v1.10.0 ([#2296](https://github.com/icoretech/airbroke/issues/2296)) ([1025007](https://github.com/icoretech/airbroke/commit/10250076931d8aed3ac7a119ddff3af1f01ecebd))
* update dependency @microlink/react-json-view to v1.31.61 ([#2282](https://github.com/icoretech/airbroke/issues/2282)) ([ecd6f31](https://github.com/icoretech/airbroke/commit/ecd6f31b39cb3aa56b4b095ce6873b219ec49cec))
* update dependency @modelcontextprotocol/server to v2.6.0 ([#2292](https://github.com/icoretech/airbroke/issues/2292)) ([80bdb6e](https://github.com/icoretech/airbroke/commit/80bdb6e5c2775bc7a029ecb87076468ebb9fd2bb))
* update dependency better-auth to v1.7.31 ([#2298](https://github.com/icoretech/airbroke/issues/2298)) ([cb012d7](https://github.com/icoretech/airbroke/commit/cb012d7a46def53037edc7694a9af49e6df73e72))
* update dependency minimatch to v11.0.18 ([#2291](https://github.com/icoretech/airbroke/issues/2291)) ([3a0b482](https://github.com/icoretech/airbroke/commit/3a0b4820e3aede3a9bd05cd396fb178fa3693ac7))
* update dependency minimatch to v11.0.19 ([#2299](https://github.com/icoretech/airbroke/issues/2299)) ([45ae6db](https://github.com/icoretech/airbroke/commit/45ae6db41022542fe3c0b6963e968d1e4580bc07))
* update dependency minimatch to v11.0.20 ([#2300](https://github.com/icoretech/airbroke/issues/2300)) ([35d55ef](https://github.com/icoretech/airbroke/commit/35d55ef0f4d941bcf63e96e6734fbed7b78224de))
* update dependency typescript to v7.1.2 ([#2293](https://github.com/icoretech/airbroke/issues/2293)) ([e6e44d9](https://github.com/icoretech/airbroke/commit/e6e44d99bceec13300841017bb440c677e3fc60f))
* update mysql2 to 3.27.0, Sentry to 11.29.0 and the AI SDK ([3ea9d03](https://github.com/icoretech/airbroke/commit/3ea9d032818c4cd5fb13cc1de78f112f3c318866))
* update sentry-javascript monorepo to v11.28.0 ([#2259](https://github.com/icoretech/airbroke/issues/2259)) ([da61143](https://github.com/icoretech/airbroke/commit/da6114337aaf267219b0da7931d2f7bda502f8d9))
* update vercel ai sdk ([#2285](https://github.com/icoretech/airbroke/issues/2285)) ([2b4a45c](https://github.com/icoretech/airbroke/commit/2b4a45c3d781c4eb7b47a4402aadcf68500a4b89))
* update vercel ai sdk ([#2297](https://github.com/icoretech/airbroke/issues/2297)) ([a1a0710](https://github.com/icoretech/airbroke/commit/a1a0710956b8f4b174326c1c866c618197ce9e01))


### Documentation

* explain replay restrictions and Test Zone configuration ([b97e15a](https://github.com/icoretech/airbroke/commit/b97e15abd9a30d775ca282832350999d0d998358))

## [1.4.14](https://github.com/icoretech/airbroke/compare/v1.4.13...v1.4.14) (2026-12-18)


### Dependencies

* update app, site, runtime, and CI dependencies ([6d48f37](https://github.com/icoretech/airbroke/commit/6d48f37b1e246a67e7455212f83674f0ca1afde1))
* update dependency @ai-sdk/react to v4.0.200 ([#2269](https://github.com/icoretech/airbroke/issues/2269)) ([9e96ef9](https://github.com/icoretech/airbroke/commit/9e96ef919d85cd55264716d3b16a3e410d371c09))
* update dependency @biomejs/biome to v2.6.10 ([#2248](https://github.com/icoretech/airbroke/issues/2248)) ([9833e0d](https://github.com/icoretech/airbroke/commit/9833e0daea6c5fa6c861decd6d22f4fe70cae16c))
* update dependency @microlink/react-json-view to v1.31.53 ([#2238](https://github.com/icoretech/airbroke/issues/2238)) ([aeefac5](https://github.com/icoretech/airbroke/commit/aeefac5df49357ba46ad71f22598a683639a9f77))
* update dependency @microlink/react-json-view to v1.31.56 ([#2256](https://github.com/icoretech/airbroke/issues/2256)) ([fb2adbc](https://github.com/icoretech/airbroke/commit/fb2adbc81f63adda00b051be525b3e161c940eb2))
* update dependency @microlink/react-json-view to v1.31.58 ([#2271](https://github.com/icoretech/airbroke/issues/2271)) ([2eef3bf](https://github.com/icoretech/airbroke/commit/2eef3bf3c4369cb1a49070c7259be9d8524bbf87))
* update dependency @modelcontextprotocol/server to v2.5.0 ([#2264](https://github.com/icoretech/airbroke/issues/2264)) ([233bd65](https://github.com/icoretech/airbroke/commit/233bd656cb21b22f60bcbe2eef3969e108a426b8))
* update dependency @types/node to v26.6.12 ([#2266](https://github.com/icoretech/airbroke/issues/2266)) ([7d92d97](https://github.com/icoretech/airbroke/commit/7d92d97d32b3a84dbb2381bfc3fcf9921aee01c9))
* update dependency @types/react to v19.3.4 ([#2280](https://github.com/icoretech/airbroke/issues/2280)) ([5f0ec8e](https://github.com/icoretech/airbroke/commit/5f0ec8e48a0bf5409a0b1e497483c49459979e01))
* update dependency better-auth to v1.7.29 ([#2229](https://github.com/icoretech/airbroke/issues/2229)) ([076aa8a](https://github.com/icoretech/airbroke/commit/076aa8acd685801e403151b0d7774c10070f6b00))
* update dependency chart.js to v4.6.3 ([#2254](https://github.com/icoretech/airbroke/issues/2254)) ([48e8503](https://github.com/icoretech/airbroke/commit/48e850372938b5d9320791ad099f0891eb596460))
* update dependency effect to v3.22.6 ([#2243](https://github.com/icoretech/airbroke/issues/2243)) ([6779a28](https://github.com/icoretech/airbroke/commit/6779a2816417d6ecd4b9cf31ab7659dedc9ae880))
* update dependency jsdom to v31.2.0 ([#2268](https://github.com/icoretech/airbroke/issues/2268)) ([28adaba](https://github.com/icoretech/airbroke/commit/28adaba4468ef15191c9a3f119979dec10b92389))
* update dependency jsdom to v31.3.0 ([#2278](https://github.com/icoretech/airbroke/issues/2278)) ([a56b8b3](https://github.com/icoretech/airbroke/commit/a56b8b382abfd4002a704df2c54b9276e2b897da))
* update dependency lucide-react to v1.82.0 ([#2209](https://github.com/icoretech/airbroke/issues/2209)) ([9361982](https://github.com/icoretech/airbroke/commit/93619824a8ddded82e251f74ae2272ac3dbd43bb))
* update dependency lucide-react to v1.83.0 ([#2228](https://github.com/icoretech/airbroke/issues/2228)) ([458868a](https://github.com/icoretech/airbroke/commit/458868a7b848686ebc76e9db0a0d977fb52bca4c))
* update dependency lucide-react to v1.84.0 ([#2230](https://github.com/icoretech/airbroke/issues/2230)) ([3ff4467](https://github.com/icoretech/airbroke/commit/3ff4467f5c73a2892521aaae31df234f5f055997))
* update dependency lucide-react to v1.86.0 ([#2239](https://github.com/icoretech/airbroke/issues/2239)) ([1bca723](https://github.com/icoretech/airbroke/commit/1bca72314eca5a2a760f22802f08a67489059716))
* update dependency lucide-react to v1.87.0 ([#2247](https://github.com/icoretech/airbroke/issues/2247)) ([0b08341](https://github.com/icoretech/airbroke/commit/0b083417ec4db3b81c743611bc3c790f7dfa52c0))
* update dependency lucide-react to v1.88.0 ([#2253](https://github.com/icoretech/airbroke/issues/2253)) ([d905f16](https://github.com/icoretech/airbroke/commit/d905f161878a2d7eae7235ab12be9532c6fceb22))
* update dependency lucide-react to v1.89.0 ([#2260](https://github.com/icoretech/airbroke/issues/2260)) ([6ced55a](https://github.com/icoretech/airbroke/commit/6ced55a9633900e87f3ab484035dad4308429d44))
* update dependency lucide-react to v1.90.0 ([#2270](https://github.com/icoretech/airbroke/issues/2270)) ([10f2977](https://github.com/icoretech/airbroke/commit/10f2977bd927df4cc9f32a41f1852ca5cafb7b37))
* update dependency lucide-react to v1.91.0 ([#2274](https://github.com/icoretech/airbroke/issues/2274)) ([cfd45b5](https://github.com/icoretech/airbroke/commit/cfd45b5a5441de47bff368386769d1db05910165))
* update dependency mcp-handler to v2.5.0 ([#2242](https://github.com/icoretech/airbroke/issues/2242)) ([76186f5](https://github.com/icoretech/airbroke/commit/76186f5d5f95a2ecc366c1e45651838eef00624c))
* update dependency mcp-handler to v2.6.0 ([#2289](https://github.com/icoretech/airbroke/issues/2289)) ([008609b](https://github.com/icoretech/airbroke/commit/008609bd7d716699dce1ea324ba076e14610a639))
* update dependency minimatch to v11.0.10 ([#2235](https://github.com/icoretech/airbroke/issues/2235)) ([82c6de0](https://github.com/icoretech/airbroke/commit/82c6de0f4ddc7c8d0d59c47cdd736484b0e81b0c))
* update dependency minimatch to v11.0.11 ([#2258](https://github.com/icoretech/airbroke/issues/2258)) ([c35f49c](https://github.com/icoretech/airbroke/commit/c35f49c5d97d3e2231ac3da3485b0837b26109de))
* update dependency minimatch to v11.0.12 ([#2262](https://github.com/icoretech/airbroke/issues/2262)) ([45f4746](https://github.com/icoretech/airbroke/commit/45f4746788c90501768567d6a6338f7922a57a26))
* update dependency minimatch to v11.0.13 ([#2277](https://github.com/icoretech/airbroke/issues/2277)) ([41d5f54](https://github.com/icoretech/airbroke/commit/41d5f54aac0bad03c598f9fbc63dba5222de0c91))
* update dependency next to v16.5.0 ([#2245](https://github.com/icoretech/airbroke/issues/2245)) ([c244b79](https://github.com/icoretech/airbroke/commit/c244b79cd54542fb8697bea6e1e40e4d398f82f7))
* update dependency node to v26.14.0 ([#2233](https://github.com/icoretech/airbroke/issues/2233)) ([552800f](https://github.com/icoretech/airbroke/commit/552800f54f8450d35ae32ada4e992cc7d5a8024f))
* update dependency node to v26.15.0 ([#2265](https://github.com/icoretech/airbroke/issues/2265)) ([a3b3a29](https://github.com/icoretech/airbroke/commit/a3b3a2955671cf92064f0f43295ed5d010dbe51b))
* update dependency postcss to v8.5.34 ([#2225](https://github.com/icoretech/airbroke/issues/2225)) ([30eb2a6](https://github.com/icoretech/airbroke/commit/30eb2a685d6f387132ab1596475d31d537158c7b))
* update dependency postcss to v8.5.35 ([#2272](https://github.com/icoretech/airbroke/issues/2272)) ([80ae9d0](https://github.com/icoretech/airbroke/commit/80ae9d0eea564fbdd8fa9fcb70c58b6050b2de48))
* update dependency recharts to v3.11.2 ([#2226](https://github.com/icoretech/airbroke/issues/2226)) ([523adc8](https://github.com/icoretech/airbroke/commit/523adc8b4aaf0a8939ab04077a2aa47aa442b652))
* update dependency shadcn to v4.24.1 ([#2250](https://github.com/icoretech/airbroke/issues/2250)) ([89a104a](https://github.com/icoretech/airbroke/commit/89a104a6a2050a5923b3283424ca646384285ac7))
* update dependency tailwind-merge to v3.7.2 ([#2237](https://github.com/icoretech/airbroke/issues/2237)) ([2269065](https://github.com/icoretech/airbroke/commit/2269065f43837b5016389f8de03552de245d964f))
* update dependency tailwind-merge to v3.7.3 ([#2240](https://github.com/icoretech/airbroke/issues/2240)) ([7bdd162](https://github.com/icoretech/airbroke/commit/7bdd162aca549ffe4f17275177d5ab8239118113))
* update dependency vite to v8.4.1 ([#2222](https://github.com/icoretech/airbroke/issues/2222)) ([808e6fc](https://github.com/icoretech/airbroke/commit/808e6fc33f5fb7cb4b31db80758feba65888d356))
* update dependency vite to v8.4.2 ([#2261](https://github.com/icoretech/airbroke/issues/2261)) ([0da3581](https://github.com/icoretech/airbroke/commit/0da3581c68f7399fbc2933fbbf81d17042752703))
* update dependency vite to v8.4.3 ([#2279](https://github.com/icoretech/airbroke/issues/2279)) ([a5c5464](https://github.com/icoretech/airbroke/commit/a5c5464f43fd1f941c6161e169c9a7701514d8e2))
* update Node.js to 26.15.1, Next.js to 16.5.3 and the AI SDK ([edd94da](https://github.com/icoretech/airbroke/commit/edd94da1e5b6a26ec6b575ae413122574acec45c))
* update Node.js, Next.js, Sentry and the AI SDK ([b3baff8](https://github.com/icoretech/airbroke/commit/b3baff82483e064e073e252152ec3adab125c306))
* update sentry-javascript monorepo to v11.19.0 ([#2208](https://github.com/icoretech/airbroke/issues/2208)) ([d0e880f](https://github.com/icoretech/airbroke/commit/d0e880fef405733eab578a903c2d286de84039af))
* update sentry-javascript monorepo to v11.20.0 ([#2227](https://github.com/icoretech/airbroke/issues/2227)) ([e792301](https://github.com/icoretech/airbroke/commit/e7923015d791ec4da08bdb877eab5e84edbf138f))
* update sentry-javascript monorepo to v11.23.0 ([#2234](https://github.com/icoretech/airbroke/issues/2234)) ([f5ca1f0](https://github.com/icoretech/airbroke/commit/f5ca1f0215a11b99d5e2a551c962bb586eb80fb8))
* update vercel ai sdk ([#2221](https://github.com/icoretech/airbroke/issues/2221)) ([07fe221](https://github.com/icoretech/airbroke/commit/07fe2219861d6a7ababcaff63359dd180804244f))
* update vercel ai sdk ([#2232](https://github.com/icoretech/airbroke/issues/2232)) ([dcdbaa9](https://github.com/icoretech/airbroke/commit/dcdbaa954f7dc45f8c9666ea55c4df1c3472b52f))
* update vercel ai sdk ([#2236](https://github.com/icoretech/airbroke/issues/2236)) ([32161b0](https://github.com/icoretech/airbroke/commit/32161b036a7131081de1f69c74389b7b8e518571))
* update vercel ai sdk ([#2241](https://github.com/icoretech/airbroke/issues/2241)) ([65996e9](https://github.com/icoretech/airbroke/commit/65996e90478e6f4354cc656815fd0d6445e1eed7))
* update vercel ai sdk ([#2251](https://github.com/icoretech/airbroke/issues/2251)) ([b87fcf1](https://github.com/icoretech/airbroke/commit/b87fcf1684700b342d9eed0e647374aeeddd5cc4))
* update vercel ai sdk ([#2252](https://github.com/icoretech/airbroke/issues/2252)) ([9bc1034](https://github.com/icoretech/airbroke/commit/9bc1034ab16bd1df49384debab170b325e94ec4b))
* update vercel ai sdk ([#2263](https://github.com/icoretech/airbroke/issues/2263)) ([3041e57](https://github.com/icoretech/airbroke/commit/3041e574a03b4f78c6fc2437db66d2ece6826c50))
* update vercel ai sdk ([#2273](https://github.com/icoretech/airbroke/issues/2273)) ([ce820b7](https://github.com/icoretech/airbroke/commit/ce820b72659ac6d766bf0894655e16bf80f39686))

## [1.4.13](https://github.com/icoretech/airbroke/compare/v1.4.12...v1.4.13) (2026-11-27)


### Dependencies

* align the Render Node runtime with the 26.13.1 container image ([1238032](https://github.com/icoretech/airbroke/commit/1238032bae26e76b5e7651447df2a4719c0d4197))
* update dependency @ai-sdk/openai to v4.0.123 ([#2210](https://github.com/icoretech/airbroke/issues/2210)) ([414fdee](https://github.com/icoretech/airbroke/commit/414fdeea32261feadcadca5afc57d7d953a9f8fb))
* update dependency @ai-sdk/react to v4.0.184 ([#2204](https://github.com/icoretech/airbroke/issues/2204)) ([a9b33c3](https://github.com/icoretech/airbroke/commit/a9b33c30fe55f79104bebee09a40cedf71b3495e))
* update dependency @biomejs/biome to v2.6.9 ([#2211](https://github.com/icoretech/airbroke/issues/2211)) ([dadbb5e](https://github.com/icoretech/airbroke/commit/dadbb5e33867ad41ae7d0f52a90ce0adde714b2a))
* update dependency @microlink/react-json-view to v1.31.52 ([#2188](https://github.com/icoretech/airbroke/issues/2188)) ([d84e830](https://github.com/icoretech/airbroke/commit/d84e8305c3db4088df197a55ede339ab37cd2929))
* update dependency @types/node to v26.6.10 ([#2212](https://github.com/icoretech/airbroke/issues/2212)) ([fdf8e12](https://github.com/icoretech/airbroke/commit/fdf8e1257976b420e3948d18a62e729093e99cd8))
* update dependency @types/node to v26.6.11 ([#2219](https://github.com/icoretech/airbroke/issues/2219)) ([0877b69](https://github.com/icoretech/airbroke/commit/0877b698fbfaaa51bc3e7759162449ff7c3a20ea))
* update dependency @types/react to v19.3.3 ([#2213](https://github.com/icoretech/airbroke/issues/2213)) ([d0170c4](https://github.com/icoretech/airbroke/commit/d0170c450e9e54cc8ff4836f3682a3f138692d08))
* update dependency better-auth to v1.7.26 ([#2195](https://github.com/icoretech/airbroke/issues/2195)) ([e29d3a7](https://github.com/icoretech/airbroke/commit/e29d3a70ff61665aef74b105f6f8898f97b9f012))
* update dependency better-auth to v1.7.27 ([#2200](https://github.com/icoretech/airbroke/issues/2200)) ([fefe16c](https://github.com/icoretech/airbroke/commit/fefe16c4e21d7891a542f0bb69c40b9d632ac7f4))
* update dependency better-auth to v1.7.28 ([#2214](https://github.com/icoretech/airbroke/issues/2214)) ([1365120](https://github.com/icoretech/airbroke/commit/1365120ae4649d91917c361e4ee6f8ca10150484))
* update dependency chart.js to v4.6.2 ([#2206](https://github.com/icoretech/airbroke/issues/2206)) ([c49ab97](https://github.com/icoretech/airbroke/commit/c49ab97f84f384042b7c702a66b6ddf2d943f92b))
* update dependency lucide-react to v1.77.0 ([#2189](https://github.com/icoretech/airbroke/issues/2189)) ([1047c20](https://github.com/icoretech/airbroke/commit/1047c20382986571a5009a95a6161c03c89cf5de))
* update dependency lucide-react to v1.78.0 ([#2205](https://github.com/icoretech/airbroke/issues/2205)) ([8a48930](https://github.com/icoretech/airbroke/commit/8a48930c936f75a0e6d19d37996cd5ccd22f6f07))
* update dependency recharts to v3.11.1 ([#2190](https://github.com/icoretech/airbroke/issues/2190)) ([5a8fadd](https://github.com/icoretech/airbroke/commit/5a8fadd9360f1dbf3f0450f1688a92216b991756))
* update dependency tailwind-merge to v3.7.1 ([#2199](https://github.com/icoretech/airbroke/issues/2199)) ([267ce95](https://github.com/icoretech/airbroke/commit/267ce9561d73e3a4eaef0ddb259af25201c8a93d))
* update sentry-javascript monorepo to v11.15.0 ([#2191](https://github.com/icoretech/airbroke/issues/2191)) ([39c1a77](https://github.com/icoretech/airbroke/commit/39c1a778dbd6e4205b79bfe493a28981ea719d85))
* update sentry-javascript monorepo to v11.16.0 ([#2202](https://github.com/icoretech/airbroke/issues/2202)) ([6f3cf33](https://github.com/icoretech/airbroke/commit/6f3cf33c28b3fc45a0d106844f2d436569ec454b))
* update the AI SDK, Sentry, Vite and Vitest ([33d5027](https://github.com/icoretech/airbroke/commit/33d5027297b43e98ecec7361153bcb19461884e0))
* update vercel ai sdk ([#2196](https://github.com/icoretech/airbroke/issues/2196)) ([1775663](https://github.com/icoretech/airbroke/commit/1775663b9adfee0dfb86c56c60eaaa4fded0c83d))
* update vercel ai sdk ([#2201](https://github.com/icoretech/airbroke/issues/2201)) ([6e122be](https://github.com/icoretech/airbroke/commit/6e122bee57528dca9b1339340e07368eec476e16))
* update vercel ai sdk ([#2207](https://github.com/icoretech/airbroke/issues/2207)) ([c4a7496](https://github.com/icoretech/airbroke/commit/c4a7496ef4384cbb6272fa77e299fe27d8b36eb5))
* update vitest monorepo to v5.1.1 ([#2194](https://github.com/icoretech/airbroke/issues/2194)) ([7948d81](https://github.com/icoretech/airbroke/commit/7948d81e7269bbd023bb9f9d5510f6c93faecd2b))
* update yarn to v4.19.0 ([#2203](https://github.com/icoretech/airbroke/issues/2203)) ([70a3693](https://github.com/icoretech/airbroke/commit/70a36936ccaf62f7fe9fd6d8d0114490dd48707c))
* upgrade Compose and CI to PostgreSQL 19 ([cbab2a0](https://github.com/icoretech/airbroke/commit/cbab2a0b8907a1d6843ca17d2a047e4d51a57609))

## [1.4.12](https://github.com/icoretech/airbroke/compare/v1.4.11...v1.4.12) (2026-11-18)


### Dependencies

* update dependency @biomejs/biome to v2.6.8 ([#2185](https://github.com/icoretech/airbroke/issues/2185)) ([210c41c](https://github.com/icoretech/airbroke/commit/210c41c8f001f7cdbdd2a513ea590eab314887cd))
* update dependency better-auth to v1.7.25 ([#2184](https://github.com/icoretech/airbroke/issues/2184)) ([25bc1fa](https://github.com/icoretech/airbroke/commit/25bc1fa8dbaca4afc80b3e2c56906a9c798f1928))
* update dependency minimatch to v11.0.9 ([#2187](https://github.com/icoretech/airbroke/issues/2187)) ([b92a769](https://github.com/icoretech/airbroke/commit/b92a769111a3b01a0eb7a263a527a3fc4f4bb50c))
* update lucide-react to 1.74.0 and react-json-view to 1.31.51 ([16adb76](https://github.com/icoretech/airbroke/commit/16adb76edfe2c7c9a2beb5a7d555b255328aa218))
* update sentry-javascript monorepo to v11.13.0 ([#2172](https://github.com/icoretech/airbroke/issues/2172)) ([79204ce](https://github.com/icoretech/airbroke/commit/79204ce758f15b41982692ea7d1762e828c4e68d))
* update Sentry, Recharts and the Vercel AI SDK ([08f5100](https://github.com/icoretech/airbroke/commit/08f510083965dfcfef2f159e6e00a1c881a7bca9))
* update vercel ai sdk ([#2183](https://github.com/icoretech/airbroke/issues/2183)) ([4b14f2c](https://github.com/icoretech/airbroke/commit/4b14f2c48dd1097cc33bc8d2ec0433075e1f31a5))

## [1.4.11](https://github.com/icoretech/airbroke/compare/v1.4.10...v1.4.11) (2026-11-15)


### Bug Fixes

* align AI SDK React Zod peer extension ([ff5dd05](https://github.com/icoretech/airbroke/commit/ff5dd05def771508abe21815fcd3cb1de2c7ee1a))
* replace orbiting robot logo with reboot mark ([f3b5926](https://github.com/icoretech/airbroke/commit/f3b5926530ee7f58d3f158a2c7e8af49521ae41e))


### Dependencies

* update dependency @biomejs/biome to v2.6.7 ([#2177](https://github.com/icoretech/airbroke/issues/2177)) ([da572e9](https://github.com/icoretech/airbroke/commit/da572e9497fb6b7b99cf9b8780ee6b6f42aaa67f))
* update dependency @microlink/react-json-view to v1.31.50 ([#2169](https://github.com/icoretech/airbroke/issues/2169)) ([2d801b0](https://github.com/icoretech/airbroke/commit/2d801b0ced6d7c884ff223c48584ba5ca5d59014))
* update dependency better-auth to v1.7.19 ([#2167](https://github.com/icoretech/airbroke/issues/2167)) ([c67b1c4](https://github.com/icoretech/airbroke/commit/c67b1c4a18ec7f6127cd94ae06252ae3b6815cac))
* update dependency better-auth to v1.7.20 ([#2157](https://github.com/icoretech/airbroke/issues/2157)) ([b3a8d09](https://github.com/icoretech/airbroke/commit/b3a8d09ea223e9c4063f4ed1f9dd2e81d0b25eac))
* update dependency better-auth to v1.7.21 ([#2174](https://github.com/icoretech/airbroke/issues/2174)) ([520c8b5](https://github.com/icoretech/airbroke/commit/520c8b5a8488ae721face5e711f9a8bd34cf7876))
* update dependency better-auth to v1.7.22 ([#2178](https://github.com/icoretech/airbroke/issues/2178)) ([7f5f799](https://github.com/icoretech/airbroke/commit/7f5f7996c256e7aa498ad5c8502f0fa7b2bef86c))
* update dependency jsdom to v31.0.1 ([#2181](https://github.com/icoretech/airbroke/issues/2181)) ([cb2b043](https://github.com/icoretech/airbroke/commit/cb2b043dfafe32fa724d53068646cbab99d14274))
* update dependency lucide-react to v1.71.0 ([#2168](https://github.com/icoretech/airbroke/issues/2168)) ([f48539d](https://github.com/icoretech/airbroke/commit/f48539d17a32148b1d5c9c8f8841e551c62dfa33))
* update dependency lucide-react to v1.72.0 ([#2160](https://github.com/icoretech/airbroke/issues/2160)) ([b742039](https://github.com/icoretech/airbroke/commit/b7420393472aad1a3bca0ac312072d2449bfad48))
* update dependency minimatch to v11.0.7 ([#2170](https://github.com/icoretech/airbroke/issues/2170)) ([8eb9e9a](https://github.com/icoretech/airbroke/commit/8eb9e9a668223302ea308c77b57be66044875344))
* update dependency minimatch to v11.0.8 ([#2175](https://github.com/icoretech/airbroke/issues/2175)) ([00267ee](https://github.com/icoretech/airbroke/commit/00267ee9a4599583d7ba578a03f248a1261d15b7))
* update dependency next to v16.4.6 ([#2166](https://github.com/icoretech/airbroke/issues/2166)) ([c4bec64](https://github.com/icoretech/airbroke/commit/c4bec64c95ae0f076fc6851f3b27addadfa7e790))
* update dependency react-doctor to v0.9.23 ([#2182](https://github.com/icoretech/airbroke/issues/2182)) ([ed2fbe6](https://github.com/icoretech/airbroke/commit/ed2fbe65c006746d14a3b1ccf52333449f5b939d))
* update dependency vite to v8.3.7 ([#2159](https://github.com/icoretech/airbroke/issues/2159)) ([ff18a8a](https://github.com/icoretech/airbroke/commit/ff18a8a47e315c0da0fb04f945d1b30342b46235))
* update dependency vite to v8.3.8 ([#2173](https://github.com/icoretech/airbroke/issues/2173)) ([a103e98](https://github.com/icoretech/airbroke/commit/a103e980a9205df5d7090b47203d7cd1c546adb0))
* update remaining stable dependencies and Node runtime ([0ea3928](https://github.com/icoretech/airbroke/commit/0ea39285fd9175a69a914ef446a34c4508478cca))
* update Sentry, MCP handler and AI SDK ([#2172](https://github.com/icoretech/airbroke/issues/2172), [#2179](https://github.com/icoretech/airbroke/issues/2179), [#2183](https://github.com/icoretech/airbroke/issues/2183)) ([ef79fc6](https://github.com/icoretech/airbroke/commit/ef79fc6b1ae25035c936e7a481b8c418a424e748))
* update vercel ai sdk ([#2171](https://github.com/icoretech/airbroke/issues/2171)) ([859a0da](https://github.com/icoretech/airbroke/commit/859a0da82f0dffb2c8caa943f65b541608aa07d0))
* update vercel ai sdk ([#2176](https://github.com/icoretech/airbroke/issues/2176)) ([1652ed6](https://github.com/icoretech/airbroke/commit/1652ed6a8b88f6712223191fe6fff8ed40b97b9c))
* update vercel ai sdk ([#2180](https://github.com/icoretech/airbroke/issues/2180)) ([1c19c25](https://github.com/icoretech/airbroke/commit/1c19c254aa127bcd255f1c5f67ba12e70406159d))

## [1.4.10](https://github.com/icoretech/airbroke/compare/v1.4.9...v1.4.10) (2026-11-10)


### Dependencies

* update AI SDK and transitive dependencies ([3f283ba](https://github.com/icoretech/airbroke/commit/3f283baaa8162296c6c9609e88d49b5105931ed4))
* update dependency @biomejs/biome to v2.6.6 ([#2156](https://github.com/icoretech/airbroke/issues/2156)) ([88e8b84](https://github.com/icoretech/airbroke/commit/88e8b847149b7b64185f69b9726b1159a351a9b1))
* update dependency @microlink/react-json-view to v1.31.46 ([#2149](https://github.com/icoretech/airbroke/issues/2149)) ([1435aee](https://github.com/icoretech/airbroke/commit/1435aee0d36b5e50259a3bd7849a2e2bb65e6a39))
* update dependency better-auth to v1.7.16 ([#2153](https://github.com/icoretech/airbroke/issues/2153)) ([314e154](https://github.com/icoretech/airbroke/commit/314e1542f20442e4392e2eea850b9ce67502270b))
* update dependency lucide-react to v1.67.0 ([#2152](https://github.com/icoretech/airbroke/issues/2152)) ([5841347](https://github.com/icoretech/airbroke/commit/584134782afc4516662309e7cb9d6d935ee61d3b))
* update dependency lucide-react to v1.68.0 ([#2155](https://github.com/icoretech/airbroke/issues/2155)) ([7d992a3](https://github.com/icoretech/airbroke/commit/7d992a314817f3128764d84069d5e242d87b7e3f))
* update dependency minimatch to v11.0.5 ([#2161](https://github.com/icoretech/airbroke/issues/2161)) ([708a043](https://github.com/icoretech/airbroke/commit/708a04339a97dd10a2076b01dcd5093bd7e98bc7))
* update dependency next to v16.4.5 ([#2154](https://github.com/icoretech/airbroke/issues/2154)) ([1be494e](https://github.com/icoretech/airbroke/commit/1be494efbea6972aad17bbdd6e2af46d6bb79131))
* update Node.js, Better Auth, Biome and transitive packages ([bcec34d](https://github.com/icoretech/airbroke/commit/bcec34d7ecaae382b5e84737fb5d42eee9249f04))
* update remaining stable runtime and test packages ([9d82daa](https://github.com/icoretech/airbroke/commit/9d82daa6ff66d63fcc37206ef9b03a5bc3c5f1fb))
* update tailwindcss monorepo to v4.3.4 ([#2150](https://github.com/icoretech/airbroke/issues/2150)) ([a367dd6](https://github.com/icoretech/airbroke/commit/a367dd6d755ada49afaed36cd0d144eb89289828))
* update tailwindcss monorepo to v4.3.5 ([#2162](https://github.com/icoretech/airbroke/issues/2162)) ([a221b03](https://github.com/icoretech/airbroke/commit/a221b0382f54ae3b2c5f15a4ebc8b356a9c44272))
* update vercel ai sdk ([#2148](https://github.com/icoretech/airbroke/issues/2148)) ([cba95f8](https://github.com/icoretech/airbroke/commit/cba95f88d8eb8bf7ff969d821f1945ba6b854940))
* update vercel ai sdk ([#2158](https://github.com/icoretech/airbroke/issues/2158)) ([7a80c79](https://github.com/icoretech/airbroke/commit/7a80c79d997720872a65d3e8f5abb442c2dbce4d))
* update vercel ai sdk ([#2163](https://github.com/icoretech/airbroke/issues/2163)) ([70870d8](https://github.com/icoretech/airbroke/commit/70870d8f7e054a47f2df0f89b0ea34b7b7d8c4e2))
* update vercel ai sdk ([#2164](https://github.com/icoretech/airbroke/issues/2164)) ([daf8282](https://github.com/icoretech/airbroke/commit/daf82826c57e17bdb8ca926642826aece0436a8e))

## [1.4.9](https://github.com/icoretech/airbroke/compare/v1.4.8...v1.4.9) (2026-11-02)


### Dependencies

* update Next.js, Vitest and frontend packages ([eed7e5e](https://github.com/icoretech/airbroke/commit/eed7e5e3504f2ccc4f03314ff11353d3f0ab5cf6))

## [1.4.8](https://github.com/icoretech/airbroke/compare/v1.4.7...v1.4.8) (2026-11-02)


### Dependencies

* update dependency @microlink/react-json-view to v1.31.44 ([#2143](https://github.com/icoretech/airbroke/issues/2143)) ([3d1da1d](https://github.com/icoretech/airbroke/commit/3d1da1d5e0d141ae750699e86aab09be27f47ebd))
* update dependency better-auth to v1.7.15 ([#2146](https://github.com/icoretech/airbroke/issues/2146)) ([1e19590](https://github.com/icoretech/airbroke/commit/1e195901cebac244f8423509bc79e6424669931c))
* update dependency lucide-react to v1.66.0 ([#2142](https://github.com/icoretech/airbroke/issues/2142)) ([df885d5](https://github.com/icoretech/airbroke/commit/df885d5a4a9c300c7e585ac51a48818aec35e4d6))
* update shadcn, cn and React Doctor ([2925a8c](https://github.com/icoretech/airbroke/commit/2925a8c33a75aa2f1e66d2587b82f899609a9462))
* update vercel ai sdk ([#2141](https://github.com/icoretech/airbroke/issues/2141)) ([50e3ed4](https://github.com/icoretech/airbroke/commit/50e3ed4563c764bdea75e16de912551e09d542cb))

## [1.4.7](https://github.com/icoretech/airbroke/compare/v1.4.6...v1.4.7) (2026-10-31)


### Dependencies

* update AI SDK and PostCSS packages ([9fed80f](https://github.com/icoretech/airbroke/commit/9fed80f85b6dad5aa8a0883e03be7b9a30393f09))
* update dependency @biomejs/biome to v2.6.4 ([#2136](https://github.com/icoretech/airbroke/issues/2136)) ([cdc8f73](https://github.com/icoretech/airbroke/commit/cdc8f73f292433f310e8f9a8c7204cbbcb114556))
* update dependency @microlink/react-json-view to v1.31.43 ([#2131](https://github.com/icoretech/airbroke/issues/2131)) ([367fd8b](https://github.com/icoretech/airbroke/commit/367fd8b192a6b260a6a8e782a76a26694d0e3c80))
* update dependency @types/node to v26.6.6 ([#2134](https://github.com/icoretech/airbroke/issues/2134)) ([346bfd8](https://github.com/icoretech/airbroke/commit/346bfd88fa7fbb1be40e94249d9d3a2015b3232a))
* update dependency better-auth to v1.7.13 ([#2126](https://github.com/icoretech/airbroke/issues/2126)) ([e0b6349](https://github.com/icoretech/airbroke/commit/e0b6349afdff1bfaf7c4fd5f3037eda2f54f828b))
* update dependency better-auth to v1.7.14 ([#2128](https://github.com/icoretech/airbroke/issues/2128)) ([7bc86b5](https://github.com/icoretech/airbroke/commit/7bc86b5c080efe7e7e15550a7e7a69b251cd6fae))
* update dependency cn to v0.5.1 ([#2139](https://github.com/icoretech/airbroke/issues/2139)) ([de21d48](https://github.com/icoretech/airbroke/commit/de21d485949dfb1b6f6491ab437200b541958456))
* update dependency lucide-react to v1.62.0 ([#2110](https://github.com/icoretech/airbroke/issues/2110)) ([e18f35c](https://github.com/icoretech/airbroke/commit/e18f35c7d77f8afe2c6246bcc713e8eedb1ea0d6))
* update dependency lucide-react to v1.63.0 ([#2133](https://github.com/icoretech/airbroke/issues/2133)) ([3f3c42a](https://github.com/icoretech/airbroke/commit/3f3c42a3c713a211c0846868e36fc30e846fd26a))
* update dependency lucide-react to v1.64.0 ([#2137](https://github.com/icoretech/airbroke/issues/2137)) ([3969254](https://github.com/icoretech/airbroke/commit/3969254dca68b152dad17a4b2dd6eb79fc4f0802))
* update dependency lucide-react to v1.65.0 ([#2140](https://github.com/icoretech/airbroke/issues/2140)) ([cf9a7b6](https://github.com/icoretech/airbroke/commit/cf9a7b65101dd845af700e971294b82a616771c3))
* update dependency shadcn to v4.23.0 ([#2132](https://github.com/icoretech/airbroke/issues/2132)) ([9e3b16c](https://github.com/icoretech/airbroke/commit/9e3b16cd32271f3883aeabdb0b3bf362d58318ca))
* update sentry-javascript monorepo to v11.10.0 ([#2125](https://github.com/icoretech/airbroke/issues/2125)) ([942e3d4](https://github.com/icoretech/airbroke/commit/942e3d4ef060aa34e867e4705f55e6b6a45ab708))
* update vercel ai sdk ([#2130](https://github.com/icoretech/airbroke/issues/2130)) ([1d7ae89](https://github.com/icoretech/airbroke/commit/1d7ae8901a9d4991e974e28194b282bcbb7cda1b))
* update vercel ai sdk ([#2135](https://github.com/icoretech/airbroke/issues/2135)) ([08949fa](https://github.com/icoretech/airbroke/commit/08949fa72f386e56cab820ab2a86b59cc4dc3734))
* update vercel ai sdk ([#2138](https://github.com/icoretech/airbroke/issues/2138)) ([89ac3e6](https://github.com/icoretech/airbroke/commit/89ac3e618efdee0c3b41e0976509034f42a886e5))

## [1.4.6](https://github.com/icoretech/airbroke/compare/v1.4.5...v1.4.6) (2026-10-24)


### Bug Fixes

* **ci:** format Airbroke workflow contract ([8cef476](https://github.com/icoretech/airbroke/commit/8cef476d73c6c4b527cf2d97cc29f868642090a1))
* **ci:** keep workflow contract outside Vitest discovery ([5f5d943](https://github.com/icoretech/airbroke/commit/5f5d94395e1bbd76c53c700ca19f28397af9fa8f))
* **ci:** order Airbroke workflow contract imports ([96aa475](https://github.com/icoretech/airbroke/commit/96aa4753a9d8596592737cfc658120914203ccb5))


### Dependencies

* update AI SDK, MCP, Sentry, Next.js, and Biome ([cb4231f](https://github.com/icoretech/airbroke/commit/cb4231f1d504594a0bfd36db8e9b67ea322b1b03))
* update dependency @microlink/react-json-view to v1.31.42 ([#2124](https://github.com/icoretech/airbroke/issues/2124)) ([fe9645b](https://github.com/icoretech/airbroke/commit/fe9645b3031f47ceeb507b091abad62f5aae8349))
* update dependency @sentry/core to v11.9.0 ([#2103](https://github.com/icoretech/airbroke/issues/2103)) ([20eee3f](https://github.com/icoretech/airbroke/commit/20eee3f9e1bbe315a66b7371bf322b1796de5979))
* update dependency chart.js to v4.6.1 ([#2123](https://github.com/icoretech/airbroke/issues/2123)) ([4b01744](https://github.com/icoretech/airbroke/commit/4b0174418df0ec7a191b3747362a64d40f453c41))
* update vercel ai sdk ([#2101](https://github.com/icoretech/airbroke/issues/2101)) ([781da2d](https://github.com/icoretech/airbroke/commit/781da2d09151650cfffbe951789895a322eb6b1f))


### Documentation

* **ci:** record development runner acceptance ([9509741](https://github.com/icoretech/airbroke/commit/9509741cc396991d5d9ac366022c93928beb47d3))

## [1.4.5](https://github.com/icoretech/airbroke/compare/v1.4.4...v1.4.5) (2026-10-22)


### Dependencies

* update Node.js to 26.12.1 and refresh transitive packages ([07c9abc](https://github.com/icoretech/airbroke/commit/07c9abc01ff822294659f1ac0c742e78fbbd1638))

## [1.4.4](https://github.com/icoretech/airbroke/compare/v1.4.3...v1.4.4) (2026-10-21)


### Bug Fixes

* **build:** validate platform candidate JSON before destructuring ([819b0d5](https://github.com/icoretech/airbroke/commit/819b0d57593cf088a84740f7e9ed0660f43a96cc))


### Dependencies

* update AI SDK, Better Auth, Biome, Lucide, shadcn, and Vite ([5621e50](https://github.com/icoretech/airbroke/commit/5621e5011a9d46c33b2ac67b5c80174539e15fe9))
* update dependency @microlink/react-json-view to v1.31.41 ([#2119](https://github.com/icoretech/airbroke/issues/2119)) ([fd7d43e](https://github.com/icoretech/airbroke/commit/fd7d43e5ea3946195b813eb25b826eb81633fc78))
* update dependency better-auth to v1.7.11 ([#2117](https://github.com/icoretech/airbroke/issues/2117)) ([f75a088](https://github.com/icoretech/airbroke/commit/f75a0880bc37fa5496bcdc52de2ae5c1f3db0340))
* update dependency postcss to v8.5.31 ([#2118](https://github.com/icoretech/airbroke/issues/2118)) ([1f02f62](https://github.com/icoretech/airbroke/commit/1f02f629213e9d1cfcfbba7d34eaeb0902072885))
* update dependency shadcn to v4.22.1 ([#2111](https://github.com/icoretech/airbroke/issues/2111)) ([902d267](https://github.com/icoretech/airbroke/commit/902d267385e49dce99a3b22bab40f7e7bdd2025e))
* use Node.js 26 with explicit Corepack installation ([9c3bbc8](https://github.com/icoretech/airbroke/commit/9c3bbc8ec5a1b43b708bd7f9c7ff5301d8db166b))
* use Ubuntu 26.04 runners across GitHub Actions ([6b57c7f](https://github.com/icoretech/airbroke/commit/6b57c7f3f6a3121a53f3b9e8cde414dff61d17d4))


### Documentation

* **deploy:** add the verified Railway template and setup guide ([6fbad31](https://github.com/icoretech/airbroke/commit/6fbad3198cab2b68147839e6f2e30231846306d5))
* remove dependency refresh sections from the upgrade guide ([75651e0](https://github.com/icoretech/airbroke/commit/75651e01b59aab543934ca942b6d745fadb194ca))

## [1.4.3](https://github.com/icoretech/airbroke/compare/v1.4.2...v1.4.3) (2026-10-17)

### Bug Fixes

- **auth:** preserve page destinations across automatic asset requests ([662f3d6](https://github.com/icoretech/airbroke/commit/662f3d6080920736e6b2894cb8bb782970fea3ee))
- **charts:** include the current hour in occurrence windows ([b7a4c62](https://github.com/icoretech/airbroke/commit/b7a4c6282ee30c5471e13790f215a0c7a2094e22))

## [1.4.2](https://github.com/icoretech/airbroke/compare/v1.4.1...v1.4.2) (2026-10-17)

### Bug Fixes

- **auth:** persist OAuth accounts using provider identities ([cd151d6](https://github.com/icoretech/airbroke/commit/cd151d63e134eb2a8654649b5acf99d65990f390))

## [1.4.1](https://github.com/icoretech/airbroke/compare/v1.4.0...v1.4.1) (2026-10-17)

### Bug Fixes

- **images:** build native release targets and gate stable tags ([37f50ee](https://github.com/icoretech/airbroke/commit/37f50ee9e9a02966b8ac1cfbee1855f07d7c1747))

## [1.4.0](https://github.com/icoretech/airbroke/compare/v1.3.1...v1.4.0) (2026-10-17)

### Bug Fixes

- **deps:** refresh supported dependencies and LTS runtime ([67c5c67](https://github.com/icoretech/airbroke/commit/67c5c67eab22e3d0d5de46f1b595f583bd69fc1a))
- **deps:** update dependency @ai-sdk/openai to v4.0.78 ([#2039](https://github.com/icoretech/airbroke/issues/2039)) ([1ee4fcc](https://github.com/icoretech/airbroke/commit/1ee4fcc4b4bef46d4017c102ade16ffa14fc19c4))
- **deps:** update dependency @microlink/react-json-view to v1.31.38 ([#2038](https://github.com/icoretech/airbroke/issues/2038)) ([a9f3554](https://github.com/icoretech/airbroke/commit/a9f3554b5aa9ce0885f2f360fe4a2d05bbd9d45d))
- **deps:** update dependency @microlink/react-json-view to v1.31.39 ([#2057](https://github.com/icoretech/airbroke/issues/2057)) ([8248caf](https://github.com/icoretech/airbroke/commit/8248cafb12fa8142ac9af756cb1af8e847431a76))
- **deps:** update dependency @microlink/react-json-view to v1.31.40 ([#2069](https://github.com/icoretech/airbroke/issues/2069)) ([68852cf](https://github.com/icoretech/airbroke/commit/68852cfee09bcff53c1f49d81365cc1a6dbcb7a6))
- **deps:** update dependency @modelcontextprotocol/server to v2.1.0 ([#2029](https://github.com/icoretech/airbroke/issues/2029)) ([edbc2ff](https://github.com/icoretech/airbroke/commit/edbc2ff7f78df0ad946191fb984725c0b2561e61))
- **deps:** update dependency @modelcontextprotocol/server to v2.2.0 ([#2042](https://github.com/icoretech/airbroke/issues/2042)) ([9a16d87](https://github.com/icoretech/airbroke/commit/9a16d8710a0db725173cd9404cc25d6e093cc349))
- **deps:** update dependency @modelcontextprotocol/server to v2.3.0 ([#2056](https://github.com/icoretech/airbroke/issues/2056)) ([e867d4f](https://github.com/icoretech/airbroke/commit/e867d4fc6c9edda579cfbc409eb1815428efa739))
- **deps:** update dependency @modelcontextprotocol/server to v2.3.1 ([#2063](https://github.com/icoretech/airbroke/issues/2063)) ([509c985](https://github.com/icoretech/airbroke/commit/509c985a30a4bc63ba55e5ae078508a5b0122508))
- **deps:** update dependency @prisma/adapter-pg to v7.10.1 ([#2106](https://github.com/icoretech/airbroke/issues/2106)) ([13b54b6](https://github.com/icoretech/airbroke/commit/13b54b6e5732e06140501963b25091638a59ff0d))
- **deps:** update dependency @prisma/client to v7.10.1 ([#2107](https://github.com/icoretech/airbroke/issues/2107)) ([53444f3](https://github.com/icoretech/airbroke/commit/53444f30c46737fc68f55008a86557302c26e87b))
- **deps:** update dependency better-auth to v1.7.10 ([#2105](https://github.com/icoretech/airbroke/issues/2105)) ([866eb92](https://github.com/icoretech/airbroke/commit/866eb926e70b95e70eae12108f4fb281f0db67bc))
- **deps:** update dependency better-auth to v1.7.6 ([#2034](https://github.com/icoretech/airbroke/issues/2034)) ([074a412](https://github.com/icoretech/airbroke/commit/074a412f881df500c5dcfe13944c086a92e06a14))
- **deps:** update dependency better-auth to v1.7.7 ([#2049](https://github.com/icoretech/airbroke/issues/2049)) ([fc5bfe7](https://github.com/icoretech/airbroke/commit/fc5bfe7dae3624c7c5942795e6a49c6853f55749))
- **deps:** update dependency better-auth to v1.7.8 ([#2096](https://github.com/icoretech/airbroke/issues/2096)) ([c55327c](https://github.com/icoretech/airbroke/commit/c55327c700554af7b6567fcfeef3a40734c06040))
- **deps:** update dependency better-auth to v1.7.9 ([#2100](https://github.com/icoretech/airbroke/issues/2100)) ([2318bf0](https://github.com/icoretech/airbroke/commit/2318bf06109fe757ed47c717bb532f35f70d7442))
- **deps:** update dependency lucide-react to v1.48.0 ([#2032](https://github.com/icoretech/airbroke/issues/2032)) ([9ad86f4](https://github.com/icoretech/airbroke/commit/9ad86f45d69be36ab3a9192148d17c908db6ee4b))
- **deps:** update dependency lucide-react to v1.49.0 ([#2046](https://github.com/icoretech/airbroke/issues/2046)) ([d235312](https://github.com/icoretech/airbroke/commit/d235312274c67eebef4554012a6469b4f1ee58aa))
- **deps:** update dependency lucide-react to v1.50.0 ([#2054](https://github.com/icoretech/airbroke/issues/2054)) ([e636533](https://github.com/icoretech/airbroke/commit/e636533caeb85b90eb8bcdcc1ecc64540e0bb3a7))
- **deps:** update dependency lucide-react to v1.51.0 ([#2058](https://github.com/icoretech/airbroke/issues/2058)) ([57c2b6b](https://github.com/icoretech/airbroke/commit/57c2b6b1f1b5a11c039edd227fbbae81976a460d))
- **deps:** update dependency lucide-react to v1.53.0 ([#2060](https://github.com/icoretech/airbroke/issues/2060)) ([b449b89](https://github.com/icoretech/airbroke/commit/b449b89107f1e2cba04dda83068d2facd44f8ff8))
- **deps:** update dependency lucide-react to v1.54.0 ([#2080](https://github.com/icoretech/airbroke/issues/2080)) ([3298a5d](https://github.com/icoretech/airbroke/commit/3298a5d54e55b2f26e8dfacb25ff93ac04e8e754))
- **deps:** update dependency lucide-react to v1.55.0 ([#2084](https://github.com/icoretech/airbroke/issues/2084)) ([b989a4f](https://github.com/icoretech/airbroke/commit/b989a4fb52867152f9e986e115bb503a83932dd2))
- **deps:** update dependency lucide-react to v1.56.0 ([#2092](https://github.com/icoretech/airbroke/issues/2092)) ([e0ef815](https://github.com/icoretech/airbroke/commit/e0ef815b254aa89096f15ba2ff55f3e119b767dd))
- **deps:** update dependency lucide-react to v1.57.0 ([#2094](https://github.com/icoretech/airbroke/issues/2094)) ([9febacd](https://github.com/icoretech/airbroke/commit/9febacd3678053ffcd590bc9b619e146306662db))
- **deps:** update dependency mcp-handler to v2.3.0 ([#2074](https://github.com/icoretech/airbroke/issues/2074)) ([6f8474b](https://github.com/icoretech/airbroke/commit/6f8474b621f7babb665d3c19b48c20e163367dbf))
- **deps:** update dependency nanoid to v6.0.2 ([#2065](https://github.com/icoretech/airbroke/issues/2065)) ([519ec9c](https://github.com/icoretech/airbroke/commit/519ec9c0bc93dc3d4cff51991877ab46a9f0ba6a))
- **deps:** update dependency next to v16.3.7 ([#2044](https://github.com/icoretech/airbroke/issues/2044)) ([c30dac8](https://github.com/icoretech/airbroke/commit/c30dac826b33517a6068fbea49b859a331e0cba6))
- **deps:** update dependency next to v16.3.8 ([#2048](https://github.com/icoretech/airbroke/issues/2048)) ([3a036a8](https://github.com/icoretech/airbroke/commit/3a036a807bc58e84f6758d58d69fa7f7bc6b7072))
- **deps:** update dependency next to v16.4.0 ([#2070](https://github.com/icoretech/airbroke/issues/2070)) ([2750d46](https://github.com/icoretech/airbroke/commit/2750d462ad0a8721ec51441e78f741d7d3169d37))
- **deps:** update dependency next to v16.4.1 ([#2097](https://github.com/icoretech/airbroke/issues/2097)) ([ef1f5ca](https://github.com/icoretech/airbroke/commit/ef1f5ca882b7a16e275395de3ed5a94e4b8c542c))
- **deps:** update dependency react-is to v19.3.1 ([#2098](https://github.com/icoretech/airbroke/issues/2098)) ([f4f487e](https://github.com/icoretech/airbroke/commit/f4f487e42678df4a73b22eef8923496708ab91b7))
- **deps:** update dependency react-syntax-highlighter to v16.1.2 ([#2077](https://github.com/icoretech/airbroke/issues/2077)) ([ec23476](https://github.com/icoretech/airbroke/commit/ec234763ac383e2e949b8d953c180c6f6b44db6e))
- **deps:** update dependency zod to v4.6.6 ([#2085](https://github.com/icoretech/airbroke/issues/2085)) ([2ceb0cf](https://github.com/icoretech/airbroke/commit/2ceb0cf5043bc17e59fce1a84104422399de2c2e))
- **deps:** update dependency zod to v4.6.7 ([#2087](https://github.com/icoretech/airbroke/issues/2087)) ([4dd24e5](https://github.com/icoretech/airbroke/commit/4dd24e5ddfc2ab0e7de119e1f888e89ba8febb71))
- **deps:** update react runtime to v19.3.1 ([#2099](https://github.com/icoretech/airbroke/issues/2099)) ([d51a443](https://github.com/icoretech/airbroke/commit/d51a443839c8d0ce43ff4cd5b147ea7b9a1896e8))
- **deps:** update sentry-javascript monorepo to v10.75.3 ([#2027](https://github.com/icoretech/airbroke/issues/2027)) ([e3b13c9](https://github.com/icoretech/airbroke/commit/e3b13c91770c6e8fd9468a72464ffd94ff532d73))
- **deps:** update sentry-javascript monorepo to v10.76.0 ([#2055](https://github.com/icoretech/airbroke/issues/2055)) ([02062da](https://github.com/icoretech/airbroke/commit/02062da3ba46cb113a4549f1f0945105517b9182))
- **deps:** update sentry-javascript monorepo to v11.5.0 ([#2072](https://github.com/icoretech/airbroke/issues/2072)) ([fb9fa26](https://github.com/icoretech/airbroke/commit/fb9fa265a0fbc9002fd0b5fa4dcdd253e266c70a))
- **deps:** update sentry-javascript monorepo to v11.6.0 ([#2079](https://github.com/icoretech/airbroke/issues/2079)) ([51e7166](https://github.com/icoretech/airbroke/commit/51e7166749e354b458074aba8043c3c6258c9477))
- **deps:** update sentry-javascript monorepo to v11.7.0 ([#2088](https://github.com/icoretech/airbroke/issues/2088)) ([43d2021](https://github.com/icoretech/airbroke/commit/43d202138ee3d89c6a5096db2bc400111bb1f2f3))
- **deps:** update vercel ai sdk ([#2028](https://github.com/icoretech/airbroke/issues/2028)) ([1b4a7ec](https://github.com/icoretech/airbroke/commit/1b4a7ecb4127057ce30fad55329a2ea09f86cc7c))
- **deps:** update vercel ai sdk ([#2037](https://github.com/icoretech/airbroke/issues/2037)) ([50ea593](https://github.com/icoretech/airbroke/commit/50ea59378d581e1d3acb883a1cee47314e7944cf))
- **deps:** update vercel ai sdk ([#2040](https://github.com/icoretech/airbroke/issues/2040)) ([95a8e0b](https://github.com/icoretech/airbroke/commit/95a8e0b7d9a20f919b365393ea2eb8c336f0e79a))
- **deps:** update vercel ai sdk ([#2041](https://github.com/icoretech/airbroke/issues/2041)) ([80999b0](https://github.com/icoretech/airbroke/commit/80999b0baeaa7523595626dc0b912126fa42abdb))
- **deps:** update vercel ai sdk ([#2043](https://github.com/icoretech/airbroke/issues/2043)) ([2cb2035](https://github.com/icoretech/airbroke/commit/2cb2035d554636b749ca66214527cc95e13ad790))
- **deps:** update vercel ai sdk ([#2052](https://github.com/icoretech/airbroke/issues/2052)) ([20d52c7](https://github.com/icoretech/airbroke/commit/20d52c7a2269fbb922888eb55410daff207dc2a6))
- **deps:** update vercel ai sdk ([#2066](https://github.com/icoretech/airbroke/issues/2066)) ([04f0b04](https://github.com/icoretech/airbroke/commit/04f0b04d8e61c8686bf340e8c38b6943c9e794b6))
- **deps:** update vercel ai sdk ([#2073](https://github.com/icoretech/airbroke/issues/2073)) ([b645794](https://github.com/icoretech/airbroke/commit/b645794aa8786acbe8e5909519e33ff9bd90e3b7))
- **deps:** update vercel ai sdk ([#2075](https://github.com/icoretech/airbroke/issues/2075)) ([1260e5d](https://github.com/icoretech/airbroke/commit/1260e5da6c35ae3cbce411f09567b5e9bc7a1279))
- **deps:** update vercel ai sdk ([#2078](https://github.com/icoretech/airbroke/issues/2078)) ([9b72895](https://github.com/icoretech/airbroke/commit/9b72895292563513121cd1701d26bee2d52121fb))
- **deps:** update vercel ai sdk ([#2082](https://github.com/icoretech/airbroke/issues/2082)) ([8473982](https://github.com/icoretech/airbroke/commit/84739829d0ebe9a57c7a3c338b0f4ef0ee960f84))
- **deps:** update vercel ai sdk ([#2090](https://github.com/icoretech/airbroke/issues/2090)) ([b71c66d](https://github.com/icoretech/airbroke/commit/b71c66d8057ed75551b0ee43ef7064a080d7bbbe))
- **deps:** update vercel ai sdk ([#2093](https://github.com/icoretech/airbroke/issues/2093)) ([26d50db](https://github.com/icoretech/airbroke/commit/26d50db283e6ba6404ded9caa436dc733518c9af))
- **ui:** restore responsive panels and action contrast ([a8bc7c3](https://github.com/icoretech/airbroke/commit/a8bc7c34913589638ff59cbced9d704c0255a96d))


### Miscellaneous Chores

- release 1.4.0 ([d607d92](https://github.com/icoretech/airbroke/commit/d607d928dba616bee74bb89dcab70c684b59fa86))

## [1.3.1](https://github.com/icoretech/airbroke/compare/v1.3.0...v1.3.1) (2026-09-24)

### Bug Fixes

- **deps:** update dependency @ai-sdk/openai to v4.0.60 ([#1984](https://github.com/icoretech/airbroke/issues/1984)) ([80ec23c](https://github.com/icoretech/airbroke/commit/80ec23c566e2d7c365647ba37befc58547de9168))
- **deps:** update dependency @microlink/react-json-view to v1.31.32 ([#1980](https://github.com/icoretech/airbroke/issues/1980)) ([2621350](https://github.com/icoretech/airbroke/commit/2621350836a761f2adc4651f4788c2400020842a))
- **deps:** update dependency @microlink/react-json-view to v1.31.33 ([#1986](https://github.com/icoretech/airbroke/issues/1986)) ([33f7204](https://github.com/icoretech/airbroke/commit/33f720415e0a435255f743a9b60d4c0e040e0f15))
- **deps:** update dependency @microlink/react-json-view to v1.31.34 ([#2007](https://github.com/icoretech/airbroke/issues/2007)) ([6a209a8](https://github.com/icoretech/airbroke/commit/6a209a807d2345a72e1a7ccb75a80968a7363d41))
- **deps:** update dependency @microlink/react-json-view to v1.31.35 ([#2018](https://github.com/icoretech/airbroke/issues/2018)) ([f3cfc49](https://github.com/icoretech/airbroke/commit/f3cfc49961f88b0ab709cb5a4f721b31040eea76))
- **deps:** update dependency @microlink/react-json-view to v1.31.37 ([#2023](https://github.com/icoretech/airbroke/issues/2023)) ([19568ed](https://github.com/icoretech/airbroke/commit/19568ed7ac00ac4c9f3e75cfe52595e9e85c2670))
- **deps:** update dependency better-auth to v1.7.3 ([#1927](https://github.com/icoretech/airbroke/issues/1927)) ([5f84da1](https://github.com/icoretech/airbroke/commit/5f84da1300422658a12e4180ebae8278c986e431))
- **deps:** update dependency better-auth to v1.7.4 ([#1995](https://github.com/icoretech/airbroke/issues/1995)) ([8f10385](https://github.com/icoretech/airbroke/commit/8f103851fcb2da56ea8a4660b21e44851215c78b))
- **deps:** update dependency better-auth to v1.7.5 ([#2009](https://github.com/icoretech/airbroke/issues/2009)) ([c842f2c](https://github.com/icoretech/airbroke/commit/c842f2c295690bc430113b7e7b6f1271a661ea9a))
- **deps:** update dependency lucide-react to v1.41.0 ([#1982](https://github.com/icoretech/airbroke/issues/1982)) ([818b6e2](https://github.com/icoretech/airbroke/commit/818b6e21f34fbd61e9098ff055575ff1d8c234ea))
- **deps:** update dependency lucide-react to v1.42.0 ([#1985](https://github.com/icoretech/airbroke/issues/1985)) ([97fc0d5](https://github.com/icoretech/airbroke/commit/97fc0d5a8278facfc9b01fcde5e91f2c9bb4a901))
- **deps:** update dependency lucide-react to v1.43.0 ([#1987](https://github.com/icoretech/airbroke/issues/1987)) ([d5036e5](https://github.com/icoretech/airbroke/commit/d5036e5f6d876f7542ef732905e96db2ec2c02c4))
- **deps:** update dependency lucide-react to v1.44.0 ([#1997](https://github.com/icoretech/airbroke/issues/1997)) ([d111038](https://github.com/icoretech/airbroke/commit/d1110388b8b336d4db194989d69c79d7e89735c9))
- **deps:** update dependency lucide-react to v1.45.0 ([#1998](https://github.com/icoretech/airbroke/issues/1998)) ([6d930d9](https://github.com/icoretech/airbroke/commit/6d930d91bf75191b3097fed59d4f6d7a82b73519))
- **deps:** update dependency lucide-react to v1.46.0 ([#2006](https://github.com/icoretech/airbroke/issues/2006)) ([8b535e8](https://github.com/icoretech/airbroke/commit/8b535e8831541dc75d7655d683130aa26ab624f0))
- **deps:** update dependency lucide-react to v1.47.0 ([#2017](https://github.com/icoretech/airbroke/issues/2017)) ([200620e](https://github.com/icoretech/airbroke/commit/200620eeaa6dcf921f40634b3e41b559dac3db25))
- **deps:** update dependency mcp-handler to v2.2.0 ([#2020](https://github.com/icoretech/airbroke/issues/2020)) ([55fedf5](https://github.com/icoretech/airbroke/commit/55fedf5a9318353f438eb4a1741b6e69c285447a))
- **deps:** update dependency next to v16.3.5 ([#1999](https://github.com/icoretech/airbroke/issues/1999)) ([1fa3f31](https://github.com/icoretech/airbroke/commit/1fa3f3168ca0faee68bd0d7c942e08e6583455ce))
- **deps:** update dependency next to v16.3.6 ([b08ab3f](https://github.com/icoretech/airbroke/commit/b08ab3fa6b75ae05b3445113074f4e399555dd3c))
- **deps:** update dependency tailwind-merge to v3.7.0 ([#2002](https://github.com/icoretech/airbroke/issues/2002)) ([566561c](https://github.com/icoretech/airbroke/commit/566561cda1b7d044c4d79f5f034dcdf0cac1c756))
- **deps:** update dependency zod to v4.6.2 ([#1991](https://github.com/icoretech/airbroke/issues/1991)) ([25e2021](https://github.com/icoretech/airbroke/commit/25e2021c890857c8f003a23fad9988750445c993))
- **deps:** update dependency zod to v4.6.4 ([#2003](https://github.com/icoretech/airbroke/issues/2003)) ([89c5d34](https://github.com/icoretech/airbroke/commit/89c5d34dbb250313157875b0044f804e8c95da4b))
- **deps:** update dependency zod to v4.6.5 ([#2005](https://github.com/icoretech/airbroke/issues/2005)) ([f2dca15](https://github.com/icoretech/airbroke/commit/f2dca15bb37e020f1c9d4ee38100936bbce93e72))
- **deps:** update react runtime to v19.3.0 ([#1992](https://github.com/icoretech/airbroke/issues/1992)) ([a810945](https://github.com/icoretech/airbroke/commit/a810945cb295950076f67bbd5394ff96c5c83758))
- **deps:** update sentry-javascript monorepo to v10.74.0 ([#1993](https://github.com/icoretech/airbroke/issues/1993)) ([2ecdcf9](https://github.com/icoretech/airbroke/commit/2ecdcf901887b8e54f520b703d2ac878a34cc7ad))
- **deps:** update sentry-javascript monorepo to v10.75.0 ([#2015](https://github.com/icoretech/airbroke/issues/2015)) ([797e6da](https://github.com/icoretech/airbroke/commit/797e6dafaa76bbee930c3755a4386ebcc94ed1cb))
- **deps:** update sentry-javascript monorepo to v10.75.1 ([#2024](https://github.com/icoretech/airbroke/issues/2024)) ([041a86b](https://github.com/icoretech/airbroke/commit/041a86bdb7cb64db19e6645157431ebbd50f360b))
- **deps:** update vercel ai sdk ([#1977](https://github.com/icoretech/airbroke/issues/1977)) ([4cd4eae](https://github.com/icoretech/airbroke/commit/4cd4eae22c748e3a67097aff239f00c0ade33bfd))
- **deps:** update vercel ai sdk ([#1983](https://github.com/icoretech/airbroke/issues/1983)) ([92e7076](https://github.com/icoretech/airbroke/commit/92e70768f1e4dfcf02f0896bdc0917b7bdc19adb))
- **deps:** update vercel ai sdk ([#1988](https://github.com/icoretech/airbroke/issues/1988)) ([5005caa](https://github.com/icoretech/airbroke/commit/5005caa9fac4db1db0fcdbc4f48879b0c55f1170))
- **deps:** update vercel ai sdk ([#1990](https://github.com/icoretech/airbroke/issues/1990)) ([bfa461a](https://github.com/icoretech/airbroke/commit/bfa461a1ea6eaa0615f695f0e4d091a725388e23))
- **deps:** update vercel ai sdk ([#2000](https://github.com/icoretech/airbroke/issues/2000)) ([f3ba0ee](https://github.com/icoretech/airbroke/commit/f3ba0eebdd8e1ab038f4121ed11adf3ec29efdea))
- **deps:** update vercel ai sdk ([#2008](https://github.com/icoretech/airbroke/issues/2008)) ([7d24992](https://github.com/icoretech/airbroke/commit/7d249925614501350021c4a2e5c5127a703f8a52))
- **deps:** update vercel ai sdk ([#2011](https://github.com/icoretech/airbroke/issues/2011)) ([0b77dae](https://github.com/icoretech/airbroke/commit/0b77daed5950fa34c1c67616b2957e2c826b7fcc))
- **deps:** update vercel ai sdk ([#2014](https://github.com/icoretech/airbroke/issues/2014)) ([95c4f01](https://github.com/icoretech/airbroke/commit/95c4f0117a27383842183f9e1a2beeab88f182f3))
- **deps:** update vercel ai sdk ([#2019](https://github.com/icoretech/airbroke/issues/2019)) ([be7dab4](https://github.com/icoretech/airbroke/commit/be7dab42eaffe4942367ba4dc38c0a1a8c25147d))
- **deps:** update vercel ai sdk ([#2021](https://github.com/icoretech/airbroke/issues/2021)) ([11c33ac](https://github.com/icoretech/airbroke/commit/11c33ac7d016516dc4374e567f43d228e9c71612))

## [1.3.0](https://github.com/icoretech/airbroke/compare/v1.2.19...v1.3.0) (2026-09-04)

### Features

- **deploy:** embed Prisma migration runtime ([0386a14](https://github.com/icoretech/airbroke/commit/0386a147df18d5278adebdd5c5382a1b9e804f88))
- **ui:** establish the base nova design system ([c5451c9](https://github.com/icoretech/airbroke/commit/c5451c9214db1cee0303bb2d9f8def448571468b))
- **ui:** show empty project occurrence activity ([483d962](https://github.com/icoretech/airbroke/commit/483d962f2e0afbeb238b1b6a8857e3ce5b356f60))


### Bug Fixes

- **auth:** reject failed Atlassian profile requests ([8c9fa2c](https://github.com/icoretech/airbroke/commit/8c9fa2cdbc2160075a5188a27f032278441959a3))
- **deps:** update dependency @microlink/react-json-view to v1.31.24 ([#1855](https://github.com/icoretech/airbroke/issues/1855)) ([fca3e1f](https://github.com/icoretech/airbroke/commit/fca3e1f20cbf3c99f85d321a60da3d2b39486d02))
- **deps:** update dependency @microlink/react-json-view to v1.31.25 ([#1864](https://github.com/icoretech/airbroke/issues/1864)) ([1faf404](https://github.com/icoretech/airbroke/commit/1faf4049f6f0674aa0bccf6ba94c893b5ce1dc52))
- **deps:** update dependency @microlink/react-json-view to v1.31.26 ([#1885](https://github.com/icoretech/airbroke/issues/1885)) ([64bafd3](https://github.com/icoretech/airbroke/commit/64bafd382e6000d4c928a4e553496d776d43284a))
- **deps:** update dependency @microlink/react-json-view to v1.31.28 ([#1895](https://github.com/icoretech/airbroke/issues/1895)) ([64a6d63](https://github.com/icoretech/airbroke/commit/64a6d638c8159ffae83fc2cad1db1e114336397a))
- **deps:** update dependency @microlink/react-json-view to v1.31.30 ([#1948](https://github.com/icoretech/airbroke/issues/1948)) ([554a9ab](https://github.com/icoretech/airbroke/commit/554a9ab4b05030a3aa3ce1c7766139f89dcbc27e))
- **deps:** update dependency @microlink/react-json-view to v1.31.31 ([#1962](https://github.com/icoretech/airbroke/issues/1962)) ([b599ff4](https://github.com/icoretech/airbroke/commit/b599ff440274f92cda3729afdb906652a100e982))
- **deps:** update dependency @modelcontextprotocol/sdk to v1.30.0 ([#1866](https://github.com/icoretech/airbroke/issues/1866)) ([0fe4e89](https://github.com/icoretech/airbroke/commit/0fe4e896cc39ab26911d70e1f1323318d70c031a))
- **deps:** update dependency better-auth to v1.6.25 ([a85f4b2](https://github.com/icoretech/airbroke/commit/a85f4b2cde466460a6760052bcfdff3d59fcd7f8))
- **deps:** update dependency better-auth to v1.6.26 ([#1892](https://github.com/icoretech/airbroke/issues/1892)) ([06a2c81](https://github.com/icoretech/airbroke/commit/06a2c816cc6ee587fa32484b6402fc226783b2e9))
- **deps:** update dependency better-auth to v1.6.27 ([#1912](https://github.com/icoretech/airbroke/issues/1912)) ([482bb1c](https://github.com/icoretech/airbroke/commit/482bb1c5466897654c27a4d798fa71719b1397d0))
- **deps:** update dependency better-auth to v1.6.28 ([#1919](https://github.com/icoretech/airbroke/issues/1919)) ([5cfea20](https://github.com/icoretech/airbroke/commit/5cfea206d4672dddf37a3c76d1f97ca6d16174e4))
- **deps:** update dependency better-auth to v1.6.29 ([#1921](https://github.com/icoretech/airbroke/issues/1921)) ([a059735](https://github.com/icoretech/airbroke/commit/a059735131b984fd657eaac6dbc9a243c6db7f24))
- **deps:** update dependency better-auth to v1.6.30 ([#1924](https://github.com/icoretech/airbroke/issues/1924)) ([22093f7](https://github.com/icoretech/airbroke/commit/22093f77333383c7d28326f9279dfd182c8c0d06))
- **deps:** update dependency lucide-react to v1.26.0 ([#1851](https://github.com/icoretech/airbroke/issues/1851)) ([8237c15](https://github.com/icoretech/airbroke/commit/8237c1562aeb6b4339e3e94cdd9c1314b64432c9))
- **deps:** update dependency lucide-react to v1.27.0 ([#1860](https://github.com/icoretech/airbroke/issues/1860)) ([c4b6c41](https://github.com/icoretech/airbroke/commit/c4b6c4158ccfcc150b064f5cff00ef62650d0460))
- **deps:** update dependency lucide-react to v1.28.0 ([#1876](https://github.com/icoretech/airbroke/issues/1876)) ([0cb3060](https://github.com/icoretech/airbroke/commit/0cb3060461d58226336c39f22a061b0da701f92a))
- **deps:** update dependency lucide-react to v1.29.0 ([#1899](https://github.com/icoretech/airbroke/issues/1899)) ([f27bd4e](https://github.com/icoretech/airbroke/commit/f27bd4e0f579f958284de012e39ff04281b78952))
- **deps:** update dependency lucide-react to v1.30.0 ([#1902](https://github.com/icoretech/airbroke/issues/1902)) ([d913f06](https://github.com/icoretech/airbroke/commit/d913f06d8c26e9a71a0ffae152534fa6d085066c))
- **deps:** update dependency lucide-react to v1.31.0 ([#1908](https://github.com/icoretech/airbroke/issues/1908)) ([4048c7f](https://github.com/icoretech/airbroke/commit/4048c7f367414d011824aeed6f81e2cbde35e12d))
- **deps:** update dependency lucide-react to v1.32.0 ([#1930](https://github.com/icoretech/airbroke/issues/1930)) ([b397c57](https://github.com/icoretech/airbroke/commit/b397c576ac7e3ccc55aaa1704ecf814351f9cc4d))
- **deps:** update dependency lucide-react to v1.33.0 ([#1931](https://github.com/icoretech/airbroke/issues/1931)) ([d4bb62c](https://github.com/icoretech/airbroke/commit/d4bb62c63b2ca71c9ef9aea8fc642507b3f5e9c9))
- **deps:** update dependency lucide-react to v1.34.0 ([#1942](https://github.com/icoretech/airbroke/issues/1942)) ([958e0f6](https://github.com/icoretech/airbroke/commit/958e0f6ce418f72c1be73adab535b52378401c69))
- **deps:** update dependency lucide-react to v1.35.0 ([#1952](https://github.com/icoretech/airbroke/issues/1952)) ([b1ec19b](https://github.com/icoretech/airbroke/commit/b1ec19bade4f03658686717913547f772daaca69))
- **deps:** update dependency lucide-react to v1.37.0 ([#1956](https://github.com/icoretech/airbroke/issues/1956)) ([b81881e](https://github.com/icoretech/airbroke/commit/b81881e17918ae4997bdf7b20a2cab16e4b7d1a2))
- **deps:** update dependency lucide-react to v1.38.0 ([#1960](https://github.com/icoretech/airbroke/issues/1960)) ([02c10a0](https://github.com/icoretech/airbroke/commit/02c10a07cbd145e3e254830f0515dc714d123bdf))
- **deps:** update dependency lucide-react to v1.39.0 ([#1965](https://github.com/icoretech/airbroke/issues/1965)) ([d3cd17e](https://github.com/icoretech/airbroke/commit/d3cd17efa75e2a4b4bf8afa13234c311f64ec384))
- **deps:** update dependency nanoid to v6.0.1 ([#1884](https://github.com/icoretech/airbroke/issues/1884)) ([5502134](https://github.com/icoretech/airbroke/commit/5502134b6709300fc6bd7f9a17c2da9e1c8a9a8c))
- **deps:** update dependency next to v16.2.12 ([#1841](https://github.com/icoretech/airbroke/issues/1841)) ([8a690d8](https://github.com/icoretech/airbroke/commit/8a690d88cc61633d0e855b2ac84875adb1af71e3))
- **deps:** update dependency next to v16.3.0 ([#1887](https://github.com/icoretech/airbroke/issues/1887)) ([1b27c74](https://github.com/icoretech/airbroke/commit/1b27c74d96a0d76525e1c3ddfccfb9fdc5509f0d))
- **deps:** update dependency next to v16.3.1 ([#1920](https://github.com/icoretech/airbroke/issues/1920)) ([1a8ed76](https://github.com/icoretech/airbroke/commit/1a8ed768007e92971b03ed45b9b83222da908800))
- **deps:** update dependency next to v16.3.2 ([#1935](https://github.com/icoretech/airbroke/issues/1935)) ([5fae78f](https://github.com/icoretech/airbroke/commit/5fae78f16e9cb3ab4a5ae9046316f4b860b9e362))
- **deps:** update dependency next to v16.3.3 ([#1945](https://github.com/icoretech/airbroke/issues/1945)) ([f48b1ea](https://github.com/icoretech/airbroke/commit/f48b1eacc505d31a6d890328b686f583cf9ca533))
- **deps:** update dependency next to v16.3.4 ([#1963](https://github.com/icoretech/airbroke/issues/1963)) ([6205a38](https://github.com/icoretech/airbroke/commit/6205a38bbc64e1356ce52fb3ca870a090afaf7bb))
- **deps:** update dependency recharts to v3.10.1 ([#1858](https://github.com/icoretech/airbroke/issues/1858)) ([84084a8](https://github.com/icoretech/airbroke/commit/84084a8ad95581737ae191dfaccc9f03073275d4))
- **deps:** update dependency zod to v4.5.2 ([#1955](https://github.com/icoretech/airbroke/issues/1955)) ([70ce6e4](https://github.com/icoretech/airbroke/commit/70ce6e415da03889cae685bb7c69ca6d3ef706f8))
- **deps:** update dependency zod to v4.5.4 ([#1957](https://github.com/icoretech/airbroke/issues/1957)) ([4b0e924](https://github.com/icoretech/airbroke/commit/4b0e924a9a2b280b098df849f309d9d1cf68cfb0))
- **deps:** update prisma monorepo to v7.10.0 ([#1947](https://github.com/icoretech/airbroke/issues/1947)) ([4ab85b2](https://github.com/icoretech/airbroke/commit/4ab85b243b690bb23cf147d7b488b1ff0f0443b4))
- **deps:** update prisma monorepo to v7.9.1 ([#1863](https://github.com/icoretech/airbroke/issues/1863)) ([a5660e2](https://github.com/icoretech/airbroke/commit/a5660e21614157e25331b6a3bddd3d4cde7e5603))
- **deps:** update sentry-javascript monorepo to v10.68.0 ([#1856](https://github.com/icoretech/airbroke/issues/1856)) ([f2b5207](https://github.com/icoretech/airbroke/commit/f2b52076a1eecdf3fbb09be7528426bb0f87ea40))
- **deps:** update sentry-javascript monorepo to v10.69.0 ([#1872](https://github.com/icoretech/airbroke/issues/1872)) ([9e4bd3d](https://github.com/icoretech/airbroke/commit/9e4bd3dc22f11d6653e40cbd0ca8888a5c4598d4))
- **deps:** update sentry-javascript monorepo to v10.70.0 ([#1910](https://github.com/icoretech/airbroke/issues/1910)) ([07d47c8](https://github.com/icoretech/airbroke/commit/07d47c819151ad02eceb71ada73144f33dce4311))
- **deps:** update sentry-javascript monorepo to v10.71.0 ([#1943](https://github.com/icoretech/airbroke/issues/1943)) ([6c505e7](https://github.com/icoretech/airbroke/commit/6c505e7140411c74e8c18239e4c73cd758feffac))
- **deps:** update sentry-javascript monorepo to v10.72.0 ([#1954](https://github.com/icoretech/airbroke/issues/1954)) ([0125807](https://github.com/icoretech/airbroke/commit/0125807f0d3a071cd788208019212228baa43ff9))
- **deps:** update sentry-javascript monorepo to v10.73.0 ([#1961](https://github.com/icoretech/airbroke/issues/1961)) ([ed4c2f5](https://github.com/icoretech/airbroke/commit/ed4c2f5dfe42a47a83c7eb325b9bf977a5375161))
- **deps:** update vercel ai sdk ([#1846](https://github.com/icoretech/airbroke/issues/1846)) ([c1fe323](https://github.com/icoretech/airbroke/commit/c1fe323df89c6f2203e55b9f34e0edf581672266))
- **deps:** update vercel ai sdk ([#1853](https://github.com/icoretech/airbroke/issues/1853)) ([6836cfd](https://github.com/icoretech/airbroke/commit/6836cfde9a0fc642a0eec33796db458c74f25362))
- **deps:** update vercel ai sdk ([#1867](https://github.com/icoretech/airbroke/issues/1867)) ([a358943](https://github.com/icoretech/airbroke/commit/a358943ece371f9b8ef0e8241b164c2a2071381f))
- **deps:** update vercel ai sdk ([#1870](https://github.com/icoretech/airbroke/issues/1870)) ([754132f](https://github.com/icoretech/airbroke/commit/754132f5e95f417804a5502791f67bc0dfebd89c))
- **deps:** update vercel ai sdk ([#1874](https://github.com/icoretech/airbroke/issues/1874)) ([149c9b3](https://github.com/icoretech/airbroke/commit/149c9b340f5de8f2bb0fcf7284dd0f410db32b59))
- **deps:** update vercel ai sdk ([#1878](https://github.com/icoretech/airbroke/issues/1878)) ([ec72b8a](https://github.com/icoretech/airbroke/commit/ec72b8ac9cd843e0631c14cdc72f15fa4a367f3c))
- **deps:** update vercel ai sdk ([#1881](https://github.com/icoretech/airbroke/issues/1881)) ([7186e70](https://github.com/icoretech/airbroke/commit/7186e70490565b4d6c50b44ed6d2fafc0e49d29c))
- **deps:** update vercel ai sdk ([#1883](https://github.com/icoretech/airbroke/issues/1883)) ([af04cf0](https://github.com/icoretech/airbroke/commit/af04cf0557b1de072894d90aba9355a0f7379a4b))
- **deps:** update vercel ai sdk ([#1886](https://github.com/icoretech/airbroke/issues/1886)) ([4fc52fc](https://github.com/icoretech/airbroke/commit/4fc52fcda2d6308559584d36893d5b880fa6bd9e))
- **deps:** update vercel ai sdk ([#1893](https://github.com/icoretech/airbroke/issues/1893)) ([f7550f1](https://github.com/icoretech/airbroke/commit/f7550f14dc600c8318a8aa75c7cf1a709a2f9df6))
- **deps:** update vercel ai sdk ([#1896](https://github.com/icoretech/airbroke/issues/1896)) ([3540ccd](https://github.com/icoretech/airbroke/commit/3540ccd280a5e4662738185c1db252e8f7db5289))
- **deps:** update vercel ai sdk ([#1900](https://github.com/icoretech/airbroke/issues/1900)) ([6c062a6](https://github.com/icoretech/airbroke/commit/6c062a6a5b8f1eb5a2c688cd91a29e29152a08a3))
- **deps:** update vercel ai sdk ([#1903](https://github.com/icoretech/airbroke/issues/1903)) ([2531c2f](https://github.com/icoretech/airbroke/commit/2531c2f19cf106c33f51edeff456aad48a6fd3b8))
- **deps:** update vercel ai sdk ([#1909](https://github.com/icoretech/airbroke/issues/1909)) ([99928a9](https://github.com/icoretech/airbroke/commit/99928a9b91d5c29c473965ae217fad0467c83a31))
- **deps:** update vercel ai sdk ([#1913](https://github.com/icoretech/airbroke/issues/1913)) ([30b7f4d](https://github.com/icoretech/airbroke/commit/30b7f4dbf00dc597bfa78f2fe2f98ea71041a061))
- **deps:** update vercel ai sdk ([#1915](https://github.com/icoretech/airbroke/issues/1915)) ([98214a7](https://github.com/icoretech/airbroke/commit/98214a7d74d5e026ecb9410b83cccdd97682fd51))
- **deps:** update vercel ai sdk ([#1917](https://github.com/icoretech/airbroke/issues/1917)) ([c041e84](https://github.com/icoretech/airbroke/commit/c041e84ea35afda26ed0caeb335a0aa97b82ecd2))
- **deps:** update vercel ai sdk ([#1922](https://github.com/icoretech/airbroke/issues/1922)) ([8c9e3ea](https://github.com/icoretech/airbroke/commit/8c9e3ea5e6953f2db9c293411f12eb3bb2b9eb4f))
- **deps:** update vercel ai sdk ([#1929](https://github.com/icoretech/airbroke/issues/1929)) ([1011246](https://github.com/icoretech/airbroke/commit/1011246d883519a3b12ad2f87136a6150d68d67d))
- **deps:** update vercel ai sdk ([#1932](https://github.com/icoretech/airbroke/issues/1932)) ([430f1d6](https://github.com/icoretech/airbroke/commit/430f1d6953e1924506011d8e976e4433b9124c12))
- **deps:** update vercel ai sdk ([#1933](https://github.com/icoretech/airbroke/issues/1933)) ([71e74fe](https://github.com/icoretech/airbroke/commit/71e74fe73d51217cf5b5c916cb17ee67a05fad5f))
- **deps:** update vercel ai sdk ([#1934](https://github.com/icoretech/airbroke/issues/1934)) ([b07f820](https://github.com/icoretech/airbroke/commit/b07f8209af50712e314112949ea4d79591ff86c9))
- **deps:** update vercel ai sdk ([#1936](https://github.com/icoretech/airbroke/issues/1936)) ([47366b3](https://github.com/icoretech/airbroke/commit/47366b3f2f3f9d40474b44997b987d306acdad1b))
- **deps:** update vercel ai sdk ([#1939](https://github.com/icoretech/airbroke/issues/1939)) ([30d478c](https://github.com/icoretech/airbroke/commit/30d478cccd9321496b1a1b182cd9d789a2e7cf4a))
- **deps:** update vercel ai sdk ([#1941](https://github.com/icoretech/airbroke/issues/1941)) ([f745f88](https://github.com/icoretech/airbroke/commit/f745f88fbba563d110c568d9141c3bfa9c806b92))
- **deps:** update vercel ai sdk ([#1944](https://github.com/icoretech/airbroke/issues/1944)) ([6f7041a](https://github.com/icoretech/airbroke/commit/6f7041ac5ff8ff6055f2c99309c7e1e55aa8444f))
- **deps:** update vercel ai sdk ([#1949](https://github.com/icoretech/airbroke/issues/1949)) ([ba4b114](https://github.com/icoretech/airbroke/commit/ba4b11436bacf81ace3dd6de8c7decb513476e49))
- **deps:** update vercel ai sdk ([#1953](https://github.com/icoretech/airbroke/issues/1953)) ([099808a](https://github.com/icoretech/airbroke/commit/099808af1651f52ab2b0e88ac0529bcb72cea8a7))
- **deps:** update vercel ai sdk ([#1958](https://github.com/icoretech/airbroke/issues/1958)) ([29b6000](https://github.com/icoretech/airbroke/commit/29b6000a54712a82edfc1484c1299e700ebb0052))
- **deps:** update vercel ai sdk ([#1964](https://github.com/icoretech/airbroke/issues/1964)) ([ba5ebd1](https://github.com/icoretech/airbroke/commit/ba5ebd1385a71ad27850939519a071140b202676))
- **deps:** update vercel ai sdk ([#1966](https://github.com/icoretech/airbroke/issues/1966)) ([9400313](https://github.com/icoretech/airbroke/commit/9400313590db38a04ff23a55dea78e8015af84f2))
- **intake:** normalize occurrence payloads for Prisma JSON ([00583b5](https://github.com/icoretech/airbroke/commit/00583b5654136be9b812f4768c8c11d09b8086df))
- **replay:** avoid consuming successful response bodies ([13431dc](https://github.com/icoretech/airbroke/commit/13431dc81a32f15c4a8dfd697dc2b9a71bcd6485))
- **ui:** harden the project overview URL fallback ([970d770](https://github.com/icoretech/airbroke/commit/970d770019f67f9caa73f79a9bdca52bbda14199))
- **ui:** keep topbar search stable during navigation ([962857b](https://github.com/icoretech/airbroke/commit/962857bd8b64163272b8c8a720fb4de8ee43422b))
- **ui:** make project notice surfaces responsive ([984261c](https://github.com/icoretech/airbroke/commit/984261c8fe2a552b34155ec8aa83d5c2d007d798))
- **ui:** preserve invalid create-project input ([a37a433](https://github.com/icoretech/airbroke/commit/a37a433eae29525ce8a1dfcbbf589cc19f8412ee))
- **ui:** preserve project test action descriptions ([e45b962](https://github.com/icoretech/airbroke/commit/e45b962f8b7a550ca849b05c9bd947161f437c61))
- **ui:** preserve responsive breadcrumb context ([e85edf9](https://github.com/icoretech/airbroke/commit/e85edf93f6e0afe6cf5afa189c044114d8c9ac35))
- **ui:** update occurrence context switch selectors ([d81ec46](https://github.com/icoretech/airbroke/commit/d81ec4611bcc8301d67683bfbbd4ed224f5cf24a))
- **ui:** use semantic status indicators ([5bb4b6d](https://github.com/icoretech/airbroke/commit/5bb4b6d4457b9ff84fe36d4043ad627d22d8d748))

## [1.2.19](https://github.com/icoretech/airbroke/compare/v1.2.18...v1.2.19) (2026-07-23)

### Bug Fixes

- **deps:** group React runtime updates ([6acc1cc](https://github.com/icoretech/airbroke/commit/6acc1ccf0f130914d10a7e48140e1e2a82994f73))
- **deps:** replace removed react-icons openai glyph ([854adaa](https://github.com/icoretech/airbroke/commit/854adaa43eca504298fecdf396fffda593951c68))
- **deps:** update dependency @microlink/react-json-view to v1.31.21 ([#1782](https://github.com/icoretech/airbroke/issues/1782)) ([92ffeb9](https://github.com/icoretech/airbroke/commit/92ffeb9f4c7f90c6ce0c13c119e6e6b36006c747))
- **deps:** update dependency @microlink/react-json-view to v1.31.22 ([#1791](https://github.com/icoretech/airbroke/issues/1791)) ([78606f1](https://github.com/icoretech/airbroke/commit/78606f1e7cd6bdeb3fd30668f032dbf774ce7f94))
- **deps:** update dependency @microlink/react-json-view to v1.31.23 ([#1837](https://github.com/icoretech/airbroke/issues/1837)) ([da719b7](https://github.com/icoretech/airbroke/commit/da719b7d2c2ff4cb9a8bcabc14b8623219d0bac1))
- **deps:** update dependency better-auth to v1.6.21 ([5f20243](https://github.com/icoretech/airbroke/commit/5f202431491e01312499f9b30eac6881519f5ac6))
- **deps:** update dependency better-auth to v1.6.22 ([facb993](https://github.com/icoretech/airbroke/commit/facb99395b2c84cc63fb5fbf73853f41a5b76aa0))
- **deps:** update dependency better-auth to v1.6.23 ([#1777](https://github.com/icoretech/airbroke/issues/1777)) ([b28e31c](https://github.com/icoretech/airbroke/commit/b28e31cd697a0232b8eeb05246af22029e74e294))
- **deps:** update dependency better-auth to v1.6.24 ([43d626e](https://github.com/icoretech/airbroke/commit/43d626e655a7d722cbfbd7c012eee7d38de0b447))
- **deps:** update dependency lucide-react to v1.22.0 ([#1775](https://github.com/icoretech/airbroke/issues/1775)) ([1e7e008](https://github.com/icoretech/airbroke/commit/1e7e008f2d0ef7313c3b5a27376f17a1a6518d1d))
- **deps:** update dependency lucide-react to v1.23.0 ([#1784](https://github.com/icoretech/airbroke/issues/1784)) ([283eda7](https://github.com/icoretech/airbroke/commit/283eda730e2764d0df96a0f94c08d795de539569))
- **deps:** update dependency lucide-react to v1.24.0 ([#1807](https://github.com/icoretech/airbroke/issues/1807)) ([b2c84b1](https://github.com/icoretech/airbroke/commit/b2c84b144a98b8add724b58ff7a38b23a75b6615))
- **deps:** update dependency lucide-react to v1.25.0 ([#1825](https://github.com/icoretech/airbroke/issues/1825)) ([b67caf3](https://github.com/icoretech/airbroke/commit/b67caf3087c17ddcfb0bbac5857e510e20437ae4))
- **deps:** update dependency nanoid to v6 ([82c82a5](https://github.com/icoretech/airbroke/commit/82c82a5ce4a032f6f8b13ca8b129be1b7434779f))
- **deps:** update dependency next to v16.2.10 ([#1786](https://github.com/icoretech/airbroke/issues/1786)) ([4720d29](https://github.com/icoretech/airbroke/commit/4720d292d8b0e6b3471533fb3bde35df5499ea41))
- **deps:** update dependency next to v16.2.11 ([8a95b54](https://github.com/icoretech/airbroke/commit/8a95b54b29d8ab8543b7167e0b820bd3addafeab))
- **deps:** update dependency react-icons to v5.7.0 ([f8bfafa](https://github.com/icoretech/airbroke/commit/f8bfafae1b0d2a2e9700fc5536266153abad091e))
- **deps:** update dependency recharts to v3.10.0 ([#1831](https://github.com/icoretech/airbroke/issues/1831)) ([e480a4b](https://github.com/icoretech/airbroke/commit/e480a4b248ad88fcc7b022553fdbe823028ce850))
- **deps:** update dependency recharts to v3.9.1 ([#1779](https://github.com/icoretech/airbroke/issues/1779)) ([3c6c968](https://github.com/icoretech/airbroke/commit/3c6c968644a75568c2089ac64cec21e4c8bd190d))
- **deps:** update dependency recharts to v3.9.2 ([#1793](https://github.com/icoretech/airbroke/issues/1793)) ([475e583](https://github.com/icoretech/airbroke/commit/475e5830076a51db1901f3ad23c0c0fe19041b62))
- **deps:** update prisma monorepo to v7.9.0 ([#1832](https://github.com/icoretech/airbroke/issues/1832)) ([49793b6](https://github.com/icoretech/airbroke/commit/49793b6f8e69a1d01d4a2c4f6fd8b1742c91f19c))
- **deps:** update radix-ui-primitives monorepo ([#1780](https://github.com/icoretech/airbroke/issues/1780)) ([4f1d251](https://github.com/icoretech/airbroke/commit/4f1d25122bd8372718080100893cc449f7a799a6))
- **deps:** update radix-ui-primitives monorepo ([#1797](https://github.com/icoretech/airbroke/issues/1797)) ([d3f07ad](https://github.com/icoretech/airbroke/commit/d3f07ad12aa631bd7c2baed8100b13947b9520a3))
- **deps:** update radix-ui-primitives monorepo ([#1829](https://github.com/icoretech/airbroke/issues/1829)) ([f5ca3f1](https://github.com/icoretech/airbroke/commit/f5ca3f1c2ca8004c077099662e383009d71310ad))
- **deps:** update react runtime to v19.2.8 ([#1843](https://github.com/icoretech/airbroke/issues/1843)) ([f482037](https://github.com/icoretech/airbroke/commit/f482037d26a59ffa516b7987287fb337b20f4178))
- **deps:** update sentry-javascript monorepo to v10.62.0 ([#1770](https://github.com/icoretech/airbroke/issues/1770)) ([a92d8f2](https://github.com/icoretech/airbroke/commit/a92d8f2d039d40b27a9d9e2bd56b0c213c9cd011))
- **deps:** update sentry-javascript monorepo to v10.63.0 ([#1785](https://github.com/icoretech/airbroke/issues/1785)) ([04e8eab](https://github.com/icoretech/airbroke/commit/04e8eabfd20bfa29089b0c69c6c44a5b68ee6223))
- **deps:** update sentry-javascript monorepo to v10.64.0 ([#1798](https://github.com/icoretech/airbroke/issues/1798)) ([7f1156f](https://github.com/icoretech/airbroke/commit/7f1156f7df9635cfd8c26f790f58341813b134a8))
- **deps:** update sentry-javascript monorepo to v10.65.0 ([#1809](https://github.com/icoretech/airbroke/issues/1809)) ([a81debc](https://github.com/icoretech/airbroke/commit/a81debcf82a22a59f7ff397063ed3dc7c8333bb0))
- **deps:** update sentry-javascript monorepo to v10.66.0 ([#1822](https://github.com/icoretech/airbroke/issues/1822)) ([e508834](https://github.com/icoretech/airbroke/commit/e50883498a9b346807d1bc035e88bdad83fdd1cd))
- **deps:** update sentry-javascript monorepo to v10.67.0 ([#1830](https://github.com/icoretech/airbroke/issues/1830)) ([a15208b](https://github.com/icoretech/airbroke/commit/a15208b55862e7039724ff8bc1a6a58bd3a79851))
- **deps:** update vercel ai sdk ([936e3cd](https://github.com/icoretech/airbroke/commit/936e3cde50fee5019bfe8c3990037c38bd9b764f))
- **deps:** update vercel ai sdk ([#1771](https://github.com/icoretech/airbroke/issues/1771)) ([4b941f9](https://github.com/icoretech/airbroke/commit/4b941f91b25eb2d06568dcfdfdc014e2b3c00032))
- **deps:** update vercel ai sdk ([#1772](https://github.com/icoretech/airbroke/issues/1772)) ([fe41a1d](https://github.com/icoretech/airbroke/commit/fe41a1d400cf7038339acd45da7f99e80220099f))
- **deps:** update vercel ai sdk ([#1773](https://github.com/icoretech/airbroke/issues/1773)) ([dd062d1](https://github.com/icoretech/airbroke/commit/dd062d1a0b58bfe04b248c1197a20cf6e44f4538))
- **deps:** update vercel ai sdk ([#1778](https://github.com/icoretech/airbroke/issues/1778)) ([8b13925](https://github.com/icoretech/airbroke/commit/8b139250ea392e9f24b5dff624fc82109a38f6ff))
- **deps:** update vercel ai sdk ([#1787](https://github.com/icoretech/airbroke/issues/1787)) ([a674397](https://github.com/icoretech/airbroke/commit/a674397a4f6afbd6ebc00a6fa43a13206c77edd0))
- **deps:** update vercel ai sdk ([#1789](https://github.com/icoretech/airbroke/issues/1789)) ([cfc3f1f](https://github.com/icoretech/airbroke/commit/cfc3f1fba8c360e00ac10f7852fea40d87163490))
- **deps:** update vercel ai sdk ([#1796](https://github.com/icoretech/airbroke/issues/1796)) ([9b0dcdb](https://github.com/icoretech/airbroke/commit/9b0dcdb50b39630e4b17ae0bd88d7284b879a131))
- **deps:** update vercel ai sdk ([#1799](https://github.com/icoretech/airbroke/issues/1799)) ([9fcc596](https://github.com/icoretech/airbroke/commit/9fcc596caf9773286c2c5b6cd061b57bc547243f))
- **deps:** update vercel ai sdk ([#1804](https://github.com/icoretech/airbroke/issues/1804)) ([a47db9f](https://github.com/icoretech/airbroke/commit/a47db9f889d0ca80b533d109ada08e775757d331))
- **deps:** update vercel ai sdk ([#1810](https://github.com/icoretech/airbroke/issues/1810)) ([b077e01](https://github.com/icoretech/airbroke/commit/b077e01b27176d9fd9b196de4da78a9de60ae28d))
- **deps:** update vercel ai sdk ([#1811](https://github.com/icoretech/airbroke/issues/1811)) ([9d5e8e2](https://github.com/icoretech/airbroke/commit/9d5e8e26acf409987c280dc6603e214f818f4250))
- **deps:** update vercel ai sdk ([#1818](https://github.com/icoretech/airbroke/issues/1818)) ([88a8a02](https://github.com/icoretech/airbroke/commit/88a8a029ee68db0df81bbed38ede8b6c1b157992))
- **deps:** update vercel ai sdk ([#1819](https://github.com/icoretech/airbroke/issues/1819)) ([cda2323](https://github.com/icoretech/airbroke/commit/cda232390248a6fad4d23384bfd960ec28c6781d))
- **deps:** update vercel ai sdk ([#1821](https://github.com/icoretech/airbroke/issues/1821)) ([d34a6e6](https://github.com/icoretech/airbroke/commit/d34a6e6d887e4efcc43ce4abaa04f621fd5e3124))
- **deps:** update vercel ai sdk ([#1824](https://github.com/icoretech/airbroke/issues/1824)) ([35ed9ac](https://github.com/icoretech/airbroke/commit/35ed9ac893dc1cfdcefcc98143394c7b41fefdc1))
- **deps:** update vercel ai sdk ([#1826](https://github.com/icoretech/airbroke/issues/1826)) ([ab6e932](https://github.com/icoretech/airbroke/commit/ab6e932396a655f901328672c78e85551b100234))
- **deps:** update vercel ai sdk ([#1833](https://github.com/icoretech/airbroke/issues/1833)) ([68a915d](https://github.com/icoretech/airbroke/commit/68a915d6c6109fdfa01edd45563b1d4897fd45a6))
- **deps:** update vercel ai sdk ([#1840](https://github.com/icoretech/airbroke/issues/1840)) ([b4f5c86](https://github.com/icoretech/airbroke/commit/b4f5c86baab2fc758d271f66cc82ba623118d0b1))
- **ui:** make sidebar skeleton hydration-safe ([6288f52](https://github.com/icoretech/airbroke/commit/6288f52cbe6fa9d29990a6f32ed3bda31ec1640c))

## [1.2.18](https://github.com/icoretech/airbroke/compare/v1.2.17...v1.2.18) (2026-06-27)

### Bug Fixes

- **deps:** update dependency nanoid to v5.1.16 ([#1763](https://github.com/icoretech/airbroke/issues/1763)) ([b235e3f](https://github.com/icoretech/airbroke/commit/b235e3f9af4b17e4c79ffc0500519f8420bb934c))
- **deps:** update dependency recharts to v3.9.0 ([#1762](https://github.com/icoretech/airbroke/issues/1762)) ([d241758](https://github.com/icoretech/airbroke/commit/d2417587f5d3a3f040233d00eda15a722dc365ff))
- **deps:** update sentry-javascript monorepo to v10.60.0 ([#1760](https://github.com/icoretech/airbroke/issues/1760)) ([cdce513](https://github.com/icoretech/airbroke/commit/cdce51313734f97576230d7dba2c9873f1225d47))
- **deps:** update sentry-javascript monorepo to v10.61.0 ([#1764](https://github.com/icoretech/airbroke/issues/1764)) ([720f872](https://github.com/icoretech/airbroke/commit/720f872a35b500bf48b63493a22cbdf6f9000dfd))
- **deps:** update vercel ai sdk ([#1757](https://github.com/icoretech/airbroke/issues/1757)) ([c78d8ce](https://github.com/icoretech/airbroke/commit/c78d8cefcabbbdab8ca192f5f4b59ee06a50a1b1))
- **deps:** update vercel ai sdk ([#1761](https://github.com/icoretech/airbroke/issues/1761)) ([eb47c02](https://github.com/icoretech/airbroke/commit/eb47c023ee4ca85607628ca03bf91b3327049f54))
- **deps:** update vercel ai sdk ([#1765](https://github.com/icoretech/airbroke/issues/1765)) ([ed79bfa](https://github.com/icoretech/airbroke/commit/ed79bfa6a2af875c1df3ac6592e25ef64b364bf1))

## [1.2.17](https://github.com/icoretech/airbroke/compare/v1.2.16...v1.2.17) (2026-06-21)

### Bug Fixes

- **deps:** update better-auth monorepo to v1.6.20 ([#1755](https://github.com/icoretech/airbroke/issues/1755)) ([0174696](https://github.com/icoretech/airbroke/commit/017469619d5519334b483949094bc0735d98e1b4))
- **deps:** update dependency @modelcontextprotocol/sdk to v1.29.0 ([#1742](https://github.com/icoretech/airbroke/issues/1742)) ([abdb5f1](https://github.com/icoretech/airbroke/commit/abdb5f1f9abe800c5d87b7a1e607c57addafa9bb))
- **deps:** update dependency nanoid to v5.1.14 ([#1750](https://github.com/icoretech/airbroke/issues/1750)) ([6092785](https://github.com/icoretech/airbroke/commit/609278501b59d3016198e2fa2ab1d573037d5d42))
- **deps:** update dependency nanoid to v5.1.15 ([#1756](https://github.com/icoretech/airbroke/issues/1756)) ([1d473e6](https://github.com/icoretech/airbroke/commit/1d473e6e56f414a9cdf9e3f0fa0948df45f9c48f))
- **deps:** update lucide monorepo to v1.21.0 ([#1744](https://github.com/icoretech/airbroke/issues/1744)) ([59c8fdc](https://github.com/icoretech/airbroke/commit/59c8fdc17769a03624aa3c37d57acd2de4fedde2))
- **deps:** update sentry-javascript monorepo to v10.58.0 ([#1739](https://github.com/icoretech/airbroke/issues/1739)) ([22d06f6](https://github.com/icoretech/airbroke/commit/22d06f6a7e8422b0dae26cdc1917e95244a7dfa1))
- **deps:** update sentry-javascript monorepo to v10.59.0 ([#1753](https://github.com/icoretech/airbroke/issues/1753)) ([429de10](https://github.com/icoretech/airbroke/commit/429de10db03700dfc478a457a6268204a899b72f))
- **deps:** update vercel ai sdk ([#1745](https://github.com/icoretech/airbroke/issues/1745)) ([ebde30b](https://github.com/icoretech/airbroke/commit/ebde30bb030b266aa335f7966eb1f2bef1cd8495))
- **deps:** update vercel ai sdk ([#1749](https://github.com/icoretech/airbroke/issues/1749)) ([1de4397](https://github.com/icoretech/airbroke/commit/1de439792c3932316e329b41ada1f2a48a4ee1f3))

## [1.2.16](https://github.com/icoretech/airbroke/compare/v1.2.15...v1.2.16) (2026-06-17)

### Bug Fixes

- **deps:** update better-auth monorepo to v1.6.15 ([#1708](https://github.com/icoretech/airbroke/issues/1708)) ([06cb1bc](https://github.com/icoretech/airbroke/commit/06cb1bc02820fd9b648182a803a532a4adcbd95c))
- **deps:** update better-auth monorepo to v1.6.16 ([#1726](https://github.com/icoretech/airbroke/issues/1726)) ([fb3e1b5](https://github.com/icoretech/airbroke/commit/fb3e1b5eba50ee6868adc881875d13b9cf176ea2))
- **deps:** update better-auth monorepo to v1.6.17 ([#1730](https://github.com/icoretech/airbroke/issues/1730)) ([b9fd363](https://github.com/icoretech/airbroke/commit/b9fd3632f9600449e7d0b177f85ab629ce94e2e3))
- **deps:** update better-auth monorepo to v1.6.18 ([#1735](https://github.com/icoretech/airbroke/issues/1735)) ([6f6eeb1](https://github.com/icoretech/airbroke/commit/6f6eeb137be4cf4ca3e28184b760f666ce68c4bc))
- **deps:** update better-auth monorepo to v1.6.19 ([#1743](https://github.com/icoretech/airbroke/issues/1743)) ([73a0c3b](https://github.com/icoretech/airbroke/commit/73a0c3b6ee517fb0c1bfad268d4266e7e4792674))
- **deps:** update lucide monorepo to v1.18.0 ([#1732](https://github.com/icoretech/airbroke/issues/1732)) ([315aa60](https://github.com/icoretech/airbroke/commit/315aa605101026f1e50f1e189163a83c88b9fcf3))
- **deps:** update nextjs monorepo to v16.2.9 ([#1725](https://github.com/icoretech/airbroke/issues/1725)) ([8fd9bf9](https://github.com/icoretech/airbroke/commit/8fd9bf9ba9bfc1031e290ddb343fecedc131e194))
- **deps:** update radix-ui-primitives monorepo ([#1722](https://github.com/icoretech/airbroke/issues/1722)) ([020e29a](https://github.com/icoretech/airbroke/commit/020e29ad2c451372b86cca495e646bfabe5a084a))
- **deps:** update radix-ui-primitives monorepo ([#1740](https://github.com/icoretech/airbroke/issues/1740)) ([76318fe](https://github.com/icoretech/airbroke/commit/76318fe3747d5fe72e4c63073f2a3a896cb9133d))
- **deps:** update sentry-javascript monorepo to v10.57.0 ([#1724](https://github.com/icoretech/airbroke/issues/1724)) ([b536b0a](https://github.com/icoretech/airbroke/commit/b536b0a81f9082421257babad5713145bdfad290))
- **deps:** update vercel ai sdk ([#1717](https://github.com/icoretech/airbroke/issues/1717)) ([f0475af](https://github.com/icoretech/airbroke/commit/f0475af28c2c2760391c36f86e2a395d2f92eb81))
- **deps:** update vercel ai sdk ([#1719](https://github.com/icoretech/airbroke/issues/1719)) ([3f7ffd5](https://github.com/icoretech/airbroke/commit/3f7ffd5e7606a601863c7e7379a02f888a93972c))
- **deps:** update vercel ai sdk ([#1723](https://github.com/icoretech/airbroke/issues/1723)) ([7edee98](https://github.com/icoretech/airbroke/commit/7edee98437a5f1613fb04e39e9b15264ce8c14e4))
- **deps:** update vercel ai sdk ([#1728](https://github.com/icoretech/airbroke/issues/1728)) ([59df674](https://github.com/icoretech/airbroke/commit/59df674078a724326ba174d40a7ac8768ab542ea))
- **deps:** update vercel ai sdk ([#1729](https://github.com/icoretech/airbroke/issues/1729)) ([5f213b0](https://github.com/icoretech/airbroke/commit/5f213b082aebc608310d3699d2cf94e7f5aadf1f))
- **deps:** update vercel ai sdk ([#1733](https://github.com/icoretech/airbroke/issues/1733)) ([ce317ea](https://github.com/icoretech/airbroke/commit/ce317ea7fee4c0adf48b22120f260003542c0d63))
- **deps:** update vercel ai sdk ([#1736](https://github.com/icoretech/airbroke/issues/1736)) ([8b0aa28](https://github.com/icoretech/airbroke/commit/8b0aa28b16439da0da1c65cb29bd22c600b2b885))
- **deps:** update vercel ai sdk ([#1741](https://github.com/icoretech/airbroke/issues/1741)) ([62df06f](https://github.com/icoretech/airbroke/commit/62df06f3fe83d36ed23aaac17ae1a553be20637d))
- restore react quality gate ([e5803c5](https://github.com/icoretech/airbroke/commit/e5803c58b4d41a2b648a2b963ffb038706902861))

## [1.2.15](https://github.com/icoretech/airbroke/compare/v1.2.14...v1.2.15) (2026-06-04)

### Bug Fixes

- **deps:** update dependency @ai-sdk/openai to v3.0.66 ([#1702](https://github.com/icoretech/airbroke/issues/1702)) ([b2085b3](https://github.com/icoretech/airbroke/commit/b2085b3ffe817b09786ec50019136c9ef38310f3))
- **deps:** update dependency @ai-sdk/openai to v3.0.67 ([#1707](https://github.com/icoretech/airbroke/issues/1707)) ([19d8088](https://github.com/icoretech/airbroke/commit/19d8088d40e323a4fceb39d6c9e45e1170efb0f3))
- **deps:** update dependency date-fns to v4.4.0 ([#1709](https://github.com/icoretech/airbroke/issues/1709)) ([5113b7a](https://github.com/icoretech/airbroke/commit/5113b7a7ac112bc17281db1cfd80ee9f7c75c597))
- **deps:** update dependency lucide-react to v1.17.0 ([#1703](https://github.com/icoretech/airbroke/issues/1703)) ([97c3ec7](https://github.com/icoretech/airbroke/commit/97c3ec7e1168ed408891630894df4bcefe1ff84a))
- **deps:** update nextjs monorepo to v16.2.7 ([#1711](https://github.com/icoretech/airbroke/issues/1711)) ([caac6cb](https://github.com/icoretech/airbroke/commit/caac6cba3cca58a77c726c67de059b367a6141cf))
- **deps:** update react monorepo ([#1712](https://github.com/icoretech/airbroke/issues/1712)) ([a96840c](https://github.com/icoretech/airbroke/commit/a96840cc543395fa41bc6d716404a4e4e0b9de5f))
- **deps:** update sentry-javascript monorepo to v10.54.0 ([#1699](https://github.com/icoretech/airbroke/issues/1699)) ([4b6f4d3](https://github.com/icoretech/airbroke/commit/4b6f4d3cd1cb3acf94af08c1f9ef8eb4753b37ae))
- **deps:** update sentry-javascript monorepo to v10.55.0 ([#1704](https://github.com/icoretech/airbroke/issues/1704)) ([da0183b](https://github.com/icoretech/airbroke/commit/da0183bf3dd734d9c99876e2b2ab83a4b8a9d77b))
- **deps:** update sentry-javascript monorepo to v10.56.0 ([#1715](https://github.com/icoretech/airbroke/issues/1715)) ([2ca63d0](https://github.com/icoretech/airbroke/commit/2ca63d0ec2e92b6114fa050e102e4a19ba139d7d))
- **deps:** update vercel ai sdk ([#1705](https://github.com/icoretech/airbroke/issues/1705)) ([38dfe48](https://github.com/icoretech/airbroke/commit/38dfe485c9fd363fb51db473498f25fa42b71be3))
- **deps:** update vercel ai sdk ([#1706](https://github.com/icoretech/airbroke/issues/1706)) ([2093be6](https://github.com/icoretech/airbroke/commit/2093be6756dc3b64c0c6958627c9d40151e2c4c2))
- **deps:** update vercel ai sdk ([#1713](https://github.com/icoretech/airbroke/issues/1713)) ([408a53b](https://github.com/icoretech/airbroke/commit/408a53b812451b037ed9ca61904e39b8c7aa92d4))
- **deps:** update vercel ai sdk ([#1716](https://github.com/icoretech/airbroke/issues/1716)) ([137d632](https://github.com/icoretech/airbroke/commit/137d6321191397ff0b1676d24773e275118a9055))

## [1.2.14](https://github.com/icoretech/airbroke/compare/v1.2.13...v1.2.14) (2026-05-24)

### Bug Fixes

- **deps:** update dependency date-fns to v4.3.0 ([38cd6ef](https://github.com/icoretech/airbroke/commit/38cd6ef487941a35f4c6122084b320956716ab04))
- **deps:** update dependency motion to v12.40.0 ([#1697](https://github.com/icoretech/airbroke/issues/1697)) ([ea9005d](https://github.com/icoretech/airbroke/commit/ea9005def05c311a38a9f1ed8f74859958d45b17))
- **deps:** update vercel ai sdk ([#1695](https://github.com/icoretech/airbroke/issues/1695)) ([c321033](https://github.com/icoretech/airbroke/commit/c321033e4f12073c3117b2d492e4024cf3f7a32a))
- **renovate:** delay npm updates for yarn age gate ([21cfc27](https://github.com/icoretech/airbroke/commit/21cfc27e389fb30e69a5ac709ce7337aad9e9df2))

## [1.2.13](https://github.com/icoretech/airbroke/compare/v1.2.12...v1.2.13) (2026-05-20)

### Bug Fixes

- **deps:** update dependency better-auth to v1.6.10 ([#1674](https://github.com/icoretech/airbroke/issues/1674)) ([e2880eb](https://github.com/icoretech/airbroke/commit/e2880ebb9207c99ac22b15f6ceacf30ce060b0da))
- **deps:** update dependency better-auth to v1.6.11 ([#1678](https://github.com/icoretech/airbroke/issues/1678)) ([3b57a34](https://github.com/icoretech/airbroke/commit/3b57a3457a125e714a9b25b29edd6d8772f0921e))
- **deps:** update dependency date-fns to v4.2.1 ([#1686](https://github.com/icoretech/airbroke/issues/1686)) ([613403b](https://github.com/icoretech/airbroke/commit/613403b5b26753c363ef3ff621e1576b015b7459))
- **deps:** update dependency lucide-react to v1.16.0 ([#1682](https://github.com/icoretech/airbroke/issues/1682)) ([a5aff69](https://github.com/icoretech/airbroke/commit/a5aff69d1f84d148304439c9db5677f43ccbf4f0))
- **deps:** update dependency motion to v12.39.0 ([#1688](https://github.com/icoretech/airbroke/issues/1688)) ([5987678](https://github.com/icoretech/airbroke/commit/5987678a083fe98f406ad5324a18c899d9128417))
- **deps:** update dependency tailwind-merge to v3.6.0 ([#1675](https://github.com/icoretech/airbroke/issues/1675)) ([9ba8562](https://github.com/icoretech/airbroke/commit/9ba856206e470af5b2866b7df265d3d6e6c7efac))
- **deps:** update sentry-javascript monorepo to v10.53.1 ([#1680](https://github.com/icoretech/airbroke/issues/1680)) ([e706b70](https://github.com/icoretech/airbroke/commit/e706b7076296d8f05ff05f83d02810bbb3bccde5))
- **deps:** update vercel ai sdk ([#1669](https://github.com/icoretech/airbroke/issues/1669)) ([1625af5](https://github.com/icoretech/airbroke/commit/1625af508593d6a26a11d98820924407bbb298c4))
- **deps:** update vercel ai sdk ([#1671](https://github.com/icoretech/airbroke/issues/1671)) ([f898beb](https://github.com/icoretech/airbroke/commit/f898bebfa43807603b337216cee2e1736dec73c2))
- **deps:** update vercel ai sdk ([#1679](https://github.com/icoretech/airbroke/issues/1679)) ([1640dde](https://github.com/icoretech/airbroke/commit/1640ddea59f8d946b39026d3e48a0393c573788a))
- **deps:** update vercel ai sdk ([#1681](https://github.com/icoretech/airbroke/issues/1681)) ([11f6419](https://github.com/icoretech/airbroke/commit/11f6419ec1f811aa4eb114496175936554e03e24))
- **deps:** update vercel ai sdk ([#1684](https://github.com/icoretech/airbroke/issues/1684)) ([5b53131](https://github.com/icoretech/airbroke/commit/5b5313198b8995266b6a199dd9be99b67256797a))
- **deps:** update vercel ai sdk ([#1685](https://github.com/icoretech/airbroke/issues/1685)) ([5d0b0b1](https://github.com/icoretech/airbroke/commit/5d0b0b147f14bd37bacc545766bd58499a067432))
- **deps:** update vercel ai sdk ([#1689](https://github.com/icoretech/airbroke/issues/1689)) ([0710ff9](https://github.com/icoretech/airbroke/commit/0710ff9e9c5e47de1890dea10aad7430098f28bb))

## [1.2.12](https://github.com/icoretech/airbroke/compare/v1.2.11...v1.2.12) (2026-05-08)

### Bug Fixes

- **deps:** update dependency @ai-sdk/openai to v3.0.61 ([#1662](https://github.com/icoretech/airbroke/issues/1662)) ([98521a5](https://github.com/icoretech/airbroke/commit/98521a5c277bd4ce4c1ec5c2644b1733950d5ced))
- **deps:** update dependency @ai-sdk/openai to v3.0.62 ([#1664](https://github.com/icoretech/airbroke/issues/1664)) ([02b47a9](https://github.com/icoretech/airbroke/commit/02b47a91ef8026e3078e293ae6b246386cfc6b68))
- **deps:** update dependency @microlink/react-json-view to v1.31.20 ([#1658](https://github.com/icoretech/airbroke/issues/1658)) ([57a07a9](https://github.com/icoretech/airbroke/commit/57a07a94f69d389c4a1367c2e1dc81b7b44e7c47))
- **deps:** update dependency lucide-react to v1.14.0 ([#1649](https://github.com/icoretech/airbroke/issues/1649)) ([3452a05](https://github.com/icoretech/airbroke/commit/3452a05b05d47639f00b3737c442bacd2b8418e6))
- **deps:** update dependency nanoid to v5.1.11 ([#1655](https://github.com/icoretech/airbroke/issues/1655)) ([2bd1c23](https://github.com/icoretech/airbroke/commit/2bd1c236359b75fa7b7d600cafe71dba615eaa9d))
- **deps:** update dependency next to v16.2.5 ([1343e7e](https://github.com/icoretech/airbroke/commit/1343e7e6f0b336a03a4682f525fb891935605501))
- **deps:** update dependency next to v16.2.6 ([#1668](https://github.com/icoretech/airbroke/issues/1668)) ([36daf34](https://github.com/icoretech/airbroke/commit/36daf3429c1862fa520c659fa985e2cd4312121e))
- **deps:** update dependency zod to v4.4.1 ([#1651](https://github.com/icoretech/airbroke/issues/1651)) ([647cd74](https://github.com/icoretech/airbroke/commit/647cd741da2f1d02c9ec339a79195e01ec274999))
- **deps:** update dependency zod to v4.4.2 ([#1657](https://github.com/icoretech/airbroke/issues/1657)) ([47ff0d5](https://github.com/icoretech/airbroke/commit/47ff0d50b069eaf5b7697ff2ea99fc16fc762ec4))
- **deps:** update dependency zod to v4.4.3 ([#1659](https://github.com/icoretech/airbroke/issues/1659)) ([31913f5](https://github.com/icoretech/airbroke/commit/31913f5184c5f2cf696f2eb69b1e57e9288a18a6))
- **deps:** update react monorepo to v19.2.6 ([5174553](https://github.com/icoretech/airbroke/commit/5174553f373dc6c8a050732124c0f683f4c1633f))
- **deps:** update sentry-javascript monorepo to v10.51.0 ([#1639](https://github.com/icoretech/airbroke/issues/1639)) ([df5964d](https://github.com/icoretech/airbroke/commit/df5964dda5f02511cb751cdda42e5611456df61e))
- **deps:** update sentry-javascript monorepo to v10.52.0 ([#1666](https://github.com/icoretech/airbroke/issues/1666)) ([01e8df8](https://github.com/icoretech/airbroke/commit/01e8df8e1064ecaa8d52e74a134e7079149b7964))
- **deps:** update vercel ai sdk ([92069c9](https://github.com/icoretech/airbroke/commit/92069c9abbadcf3b90d5fcd5c8295f6ae5e9f92b))
- **deps:** update vercel ai sdk ([#1650](https://github.com/icoretech/airbroke/issues/1650)) ([252352a](https://github.com/icoretech/airbroke/commit/252352a732fc8e54000c0d703740d92347a66bfa))
- **deps:** update vercel ai sdk ([#1653](https://github.com/icoretech/airbroke/issues/1653)) ([578df44](https://github.com/icoretech/airbroke/commit/578df44dc79d9e0a81ce372555ec189781727482))
- **deps:** update vercel ai sdk ([#1661](https://github.com/icoretech/airbroke/issues/1661)) ([1223113](https://github.com/icoretech/airbroke/commit/1223113c7c128a2788657fb3dfd606ce12baabf3))

## [1.2.11](https://github.com/icoretech/airbroke/compare/v1.2.10...v1.2.11) (2026-04-28)

### Bug Fixes

- **deps:** update dependency @microlink/react-json-view to v1.31.19 ([#1644](https://github.com/icoretech/airbroke/issues/1644)) ([d8effe3](https://github.com/icoretech/airbroke/commit/d8effe346876157216d1c8348facc2dc73324d59))
- **deps:** update dependency lucide-react to v1.12.0 ([#1646](https://github.com/icoretech/airbroke/issues/1646)) ([d6554cd](https://github.com/icoretech/airbroke/commit/d6554cdf30328e53aaeb80bfc98ad82e98f129dd))

## [1.2.10](https://github.com/icoretech/airbroke/compare/v1.2.9...v1.2.10) (2026-04-26)

### Bug Fixes

- **auth:** harden provider client id handling ([c370cc1](https://github.com/icoretech/airbroke/commit/c370cc1a51e4ada66e656d551736da51e8f745f3))
- **deps:** update dependency better-auth to v1.6.6 ([#1632](https://github.com/icoretech/airbroke/issues/1632)) ([41a807a](https://github.com/icoretech/airbroke/commit/41a807a6b4ee56f13996a9fcde292994b7b1ee3d))
- **deps:** update dependency better-auth to v1.6.7 ([#1634](https://github.com/icoretech/airbroke/issues/1634)) ([0e90f13](https://github.com/icoretech/airbroke/commit/0e90f13a5d664be2401ab2e47d36489d19d8ad3e))
- **deps:** update dependency better-auth to v1.6.9 ([#1640](https://github.com/icoretech/airbroke/issues/1640)) ([7b759d8](https://github.com/icoretech/airbroke/commit/7b759d83565c3511bdd9e980b6ca8e76a217c8e0))
- **deps:** update dependency lucide-react to v1.11.0 ([#1638](https://github.com/icoretech/airbroke/issues/1638)) ([358afa5](https://github.com/icoretech/airbroke/commit/358afa59cca8c552220aa439a3e3509eb9066124))
- **deps:** update prisma monorepo to v7.8.0 ([#1635](https://github.com/icoretech/airbroke/issues/1635)) ([429ac53](https://github.com/icoretech/airbroke/commit/429ac535adc0e5af1f98d8331549465333e1f35b))
- improve MCP project discovery for agent lookups ([4488a67](https://github.com/icoretech/airbroke/commit/4488a6765dd432323dac8f9e3042783af255e8d8))

## [1.2.9](https://github.com/icoretech/airbroke/compare/v1.2.8...v1.2.9) (2026-04-21)

### Bug Fixes

- **deps:** update dependency @microlink/react-json-view to v1.31.18 ([#1610](https://github.com/icoretech/airbroke/issues/1610)) ([50f659b](https://github.com/icoretech/airbroke/commit/50f659b73d42a9c813b1dfb90ac7fcc13e3e00af))
- **deps:** update dependency better-auth to v1.6.2 ([7329232](https://github.com/icoretech/airbroke/commit/7329232e19841b3047c160b57745d11f7f150578))
- **deps:** update dependency better-auth to v1.6.5 ([#1622](https://github.com/icoretech/airbroke/issues/1622)) ([69197bf](https://github.com/icoretech/airbroke/commit/69197bf61457e84fa51988d26a246e22adb39981))
- **deps:** update dependency nanoid to v5.1.9 ([#1625](https://github.com/icoretech/airbroke/issues/1625)) ([d3116e8](https://github.com/icoretech/airbroke/commit/d3116e8140d7bb9e528d2e521801a8035cc1eaf5))
- **deps:** update dependency next to v16.2.4 ([#1626](https://github.com/icoretech/airbroke/issues/1626)) ([0382952](https://github.com/icoretech/airbroke/commit/038295212fe1ef7722d39013373a968f81e22089))
- **deps:** update sentry-javascript monorepo to v10.49.0 ([#1614](https://github.com/icoretech/airbroke/issues/1614)) ([51bf26f](https://github.com/icoretech/airbroke/commit/51bf26f561d353a37079c3153323e958b22d660e))
- **deps:** update vercel ai sdk ([#1616](https://github.com/icoretech/airbroke/issues/1616)) ([5e4f676](https://github.com/icoretech/airbroke/commit/5e4f676b8ce6a75a8478f171a5ac5b4aa1be2532))
- **deps:** update vercel ai sdk ([#1618](https://github.com/icoretech/airbroke/issues/1618)) ([8d0a82b](https://github.com/icoretech/airbroke/commit/8d0a82b11460466bd18c6f8deae9b8343551ff48))
- **deps:** update vercel ai sdk ([#1620](https://github.com/icoretech/airbroke/issues/1620)) ([8cfc5e9](https://github.com/icoretech/airbroke/commit/8cfc5e96cd4d7192710112f1357b8aefd49943b2))
- **deps:** update vercel ai sdk ([#1623](https://github.com/icoretech/airbroke/issues/1623)) ([48b3659](https://github.com/icoretech/airbroke/commit/48b3659bad90aa34f7f0847941522d568daf5b67))

## [1.2.8](https://github.com/icoretech/airbroke/compare/v1.2.7...v1.2.8) (2026-04-09)

### Bug Fixes

- **deps:** update dependency better-auth to v1.6.0 ([#1598](https://github.com/icoretech/airbroke/issues/1598)) ([b4af5da](https://github.com/icoretech/airbroke/commit/b4af5daa0e60ff21264081a24aa0ada555d95b1c))
- **deps:** update dependency better-auth to v1.6.1 ([#1606](https://github.com/icoretech/airbroke/issues/1606)) ([a471b07](https://github.com/icoretech/airbroke/commit/a471b078a159045d60972b1840c9335fad964845))
- **deps:** update dependency next to v16.2.3 ([#1607](https://github.com/icoretech/airbroke/issues/1607)) ([e156193](https://github.com/icoretech/airbroke/commit/e156193f61a6c7a6b32174bbf521307e0b9ab7bc))
- **deps:** update prisma monorepo to v7.7.0 ([#1602](https://github.com/icoretech/airbroke/issues/1602)) ([ac7164c](https://github.com/icoretech/airbroke/commit/ac7164cfbf762143f321cf625500b5d1c389b463))
- **deps:** update react monorepo to v19.2.5 ([#1608](https://github.com/icoretech/airbroke/issues/1608)) ([31f6c7c](https://github.com/icoretech/airbroke/commit/31f6c7c62be05677fe0ab47908bf43f1bf1b147d))
- **deps:** update vercel ai sdk ([#1597](https://github.com/icoretech/airbroke/issues/1597)) ([a6aa2fb](https://github.com/icoretech/airbroke/commit/a6aa2fb7db6d6f3d36b18cc92435bb02fb7e6113))
- **deps:** update vercel ai sdk ([#1603](https://github.com/icoretech/airbroke/issues/1603)) ([658c325](https://github.com/icoretech/airbroke/commit/658c325c13452212a52f87956d43fd1345184c34))
- **deps:** update vercel ai sdk ([#1605](https://github.com/icoretech/airbroke/issues/1605)) ([ed6bb22](https://github.com/icoretech/airbroke/commit/ed6bb221cee0c34da88ddfc8ef2c652681ab7429))

## [1.2.7](https://github.com/icoretech/airbroke/compare/v1.2.6...v1.2.7) (2026-04-05)

### Features

- add airbroke_get_setup_guide MCP tool ([7f7611a](https://github.com/icoretech/airbroke/commit/7f7611aede916a290b0ff2b743fb3b8d3cb84e0e))
- add autolink utility for URLs and issue tracker references ([e2bd8b0](https://github.com/icoretech/airbroke/commit/e2bd8b0ea90722a4b0905038857e2853de300f60))
- add remark CRUD server actions with ownership checks ([02513fc](https://github.com/icoretech/airbroke/commit/02513fc09fcbec5fa78d69f217d165998468f8c6))
- add Remark model for notice and occurrence notes ([102345a](https://github.com/icoretech/airbroke/commit/102345abbdfcba780f25c1ef3129ff4f86c20897))
- add remark query layer for notices and occurrences ([836cda2](https://github.com/icoretech/airbroke/commit/836cda2d74587a1aaa07b50dd8939edd143d3e95))
- add RemarkForm, RemarkItem, and RemarkThread components ([c3bb08f](https://github.com/icoretech/airbroke/commit/c3bb08fe44a18f08bb7f220db158cd79581d69b8))
- embed remarks in MCP get_notice and get_occurrence responses ([d826b80](https://github.com/icoretech/airbroke/commit/d826b803262b47b8c4b84b827265cd5e95b5820d))
- wire Remarks tab into occurrence page and Remarks section into notice page ([d4f03ae](https://github.com/icoretech/airbroke/commit/d4f03aecb8f8b19791468cbdd43352dd4475871b))


### Bug Fixes

- omit occurrence_id from remark create when not provided ([8f30e69](https://github.com/icoretech/airbroke/commit/8f30e69da3849abefb9424401078610f20f52481))
- use BigInt() instead of literal 7n to avoid ES2020 target error ([0dfeb2a](https://github.com/icoretech/airbroke/commit/0dfeb2aa8b943819f125c3a83489bad0f32e955f))

## [1.2.6](https://github.com/icoretech/airbroke/compare/v1.2.5...v1.2.6) (2026-04-04)

### Features

- add bulk resolve/reinstate server actions for notices ([635ef89](https://github.com/icoretech/airbroke/commit/635ef896f6c62de318054778929900095333a16a))
- add inline resolve and bookmark buttons to occurrences table ([3cdfd7c](https://github.com/icoretech/airbroke/commit/3cdfd7ce4320187b57de9f66f3f7feb407e46df4))
- add notice-level resolved filtering to MCP tools ([23b7489](https://github.com/icoretech/airbroke/commit/23b748985594a896cc228858d61c3c7dc643dd54))
- add resolved filter to notice/occurrence queries and route params ([3ef2b9f](https://github.com/icoretech/airbroke/commit/3ef2b9f0742e5ac76c7ca02ac45daa8b63d30245))
- add resolved_at to notices with PostgreSQL sync trigger ([145e0a3](https://github.com/icoretech/airbroke/commit/145e0a35bbf062fd737bfed8d87a90674c4c6773))
- add StatusFilter, ResolveNoticeButton, fix occurrence revalidation ([8f8e4c4](https://github.com/icoretech/airbroke/commit/8f8e4c47f28773539772e53386a852a58b592023))
- wire StatusFilter, ResolveNoticeButton, and bulk actions into pages ([a5c5929](https://github.com/icoretech/airbroke/commit/a5c5929c186fdd88badbb89bf0356415055de7b6))


### Bug Fixes

- default occurrences to unresolved filter, matching notices behavior ([17ebbb2](https://github.com/icoretech/airbroke/commit/17ebbb26b2b95e0497901b11cc60392005709b37))
- make notice resolve/reinstate button icon-only ([6e4f04b](https://github.com/icoretech/airbroke/commit/6e4f04b39c7943bd91ef5cc0cf3ecb3a05344146))
- match resolved badge style between notices and occurrences tables ([0657ff2](https://github.com/icoretech/airbroke/commit/0657ff24c29519092c5d0dc698e5a6bcca3a2342))
- move resolved badge before notice title, after env label ([c9f8537](https://github.com/icoretech/airbroke/commit/c9f85377f0725a4daf8ec5c5d454b16423aac668))
- resolve biome optional chain warning and Next.js logo aspect ratio ([348cbb5](https://github.com/icoretech/airbroke/commit/348cbb5a4a8e63909c2a431a7ce60087bb935c6c))
- restore docs/agents/ in git, keep rest of docs/ ignored ([3d25df6](https://github.com/icoretech/airbroke/commit/3d25df6d25a7a875fd2f0ae92aaa4e7c6c87d820))
- sidebar logo uses explicit 32px inline style to prevent resize warning ([9310efc](https://github.com/icoretech/airbroke/commit/9310efc3d60606b64ae9bd744a385f4d28ee92b6))
- StatusFilter default mismatch and AppShell logo aspect ratio ([c826ead](https://github.com/icoretech/airbroke/commit/c826ead2ad5acb476c28368419c8dba7f60dd8e4))

## [1.2.5](https://github.com/icoretech/airbroke/compare/v1.2.4...v1.2.5) (2026-04-04)

### Bug Fixes

- **deps:** update dependency @microlink/react-json-view to v1.31.16 ([#1593](https://github.com/icoretech/airbroke/issues/1593)) ([3293cb6](https://github.com/icoretech/airbroke/commit/3293cb6299b8ff44ed793670b743cad6ec4f5f7e))
- **deps:** update vercel ai sdk ([#1588](https://github.com/icoretech/airbroke/issues/1588)) ([46859d4](https://github.com/icoretech/airbroke/commit/46859d4ae68c34877595ccca2bea4682d8c57955))
- **deps:** update vercel ai sdk ([#1590](https://github.com/icoretech/airbroke/issues/1590)) ([969e8c8](https://github.com/icoretech/airbroke/commit/969e8c86080c95c54b8db15529b8a83de0fe2771))
- **deps:** update vercel ai sdk ([#1591](https://github.com/icoretech/airbroke/issues/1591)) ([fa6ee55](https://github.com/icoretech/airbroke/commit/fa6ee5563dad49397288812c6050c8f1fd0146e5))
- **deps:** update vercel ai sdk ([#1594](https://github.com/icoretech/airbroke/issues/1594)) ([7d41b0d](https://github.com/icoretech/airbroke/commit/7d41b0d381f5a4b1629ef2177804f3cc75c9d060))

## [1.2.4](https://github.com/icoretech/airbroke/compare/v1.2.3...v1.2.4) (2026-04-01)

### Bug Fixes

- **deps:** update dependency @ai-sdk/openai to v3.0.49 ([#1583](https://github.com/icoretech/airbroke/issues/1583)) ([5dace99](https://github.com/icoretech/airbroke/commit/5dace991deb916816960a5123a5ebfa9a917d999))
- **deps:** update dependency next to v16.2.2 ([#1587](https://github.com/icoretech/airbroke/issues/1587)) ([2df8f98](https://github.com/icoretech/airbroke/commit/2df8f980db7474fc0bb52835b131262e39d60989))
- **deps:** update sentry-javascript monorepo to v10.47.0 ([#1585](https://github.com/icoretech/airbroke/issues/1585)) ([ab3cbf0](https://github.com/icoretech/airbroke/commit/ab3cbf019296c4d4f2e4307096cd050f08bbc1d2))
- **deps:** update vercel ai sdk ([#1586](https://github.com/icoretech/airbroke/issues/1586)) ([709bb97](https://github.com/icoretech/airbroke/commit/709bb9734d68bd19d08dd96a01f2390b8370b3de))

## [1.2.3](https://github.com/icoretech/airbroke/compare/v1.2.2...v1.2.3) (2026-03-27)

### Bug Fixes

- **deps:** update prisma monorepo to v7.6.0 ([#1579](https://github.com/icoretech/airbroke/issues/1579)) ([baf3e65](https://github.com/icoretech/airbroke/commit/baf3e65b861fd9726f8d3d4d2cc1fbb748405a59))
- **deps:** update vercel ai sdk ([0daf803](https://github.com/icoretech/airbroke/commit/0daf8030bcac685e7a9aa5dfa74838b57c67f379))
- **deps:** update vercel ai sdk ([#1577](https://github.com/icoretech/airbroke/issues/1577)) ([83772e2](https://github.com/icoretech/airbroke/commit/83772e28943e73a598f733c20cca1f44fb1e46c7))

## [1.2.2](https://github.com/icoretech/airbroke/compare/v1.2.1...v1.2.2) (2026-03-26)

### Bug Fixes

- **deps:** merge lucide-react v1 update ([f15efcf](https://github.com/icoretech/airbroke/commit/f15efcf5e9987b4b55017b3a383055b1364896e1))
- **deps:** merge vercel ai sdk update ([8561961](https://github.com/icoretech/airbroke/commit/8561961a4632e3b8022f6ebcef88089519a78a9f))
- **deps:** update dependency @microlink/react-json-view to v1.31.15 ([#1575](https://github.com/icoretech/airbroke/issues/1575)) ([5665b2a](https://github.com/icoretech/airbroke/commit/5665b2a992a24cfe15c25eea781fcf7ed0acea58))
- **deps:** update dependency recharts to v3.8.1 ([#1571](https://github.com/icoretech/airbroke/issues/1571)) ([808b4dc](https://github.com/icoretech/airbroke/commit/808b4dc7ab4d08d492eebb47b56e3dc6f3e87c89))
- **deps:** update sentry-javascript monorepo to v10.46.0 ([#1573](https://github.com/icoretech/airbroke/issues/1573)) ([8605287](https://github.com/icoretech/airbroke/commit/860528780154d5bbc920a13b620fde247f5d3b86))
- **deps:** update vercel ai sdk ([c5b133b](https://github.com/icoretech/airbroke/commit/c5b133bdf6eb61a12eb492e7dafa5e3860ca7123))
- **deps:** update vercel ai sdk ([25b3eff](https://github.com/icoretech/airbroke/commit/25b3efff072ae0465f830ef87609b704a0fb9640))
- **deps:** update vercel ai sdk ([50bbad7](https://github.com/icoretech/airbroke/commit/50bbad799e19ebae0416980edc67618db5c0c078))
- **deps:** update vercel ai sdk ([#1569](https://github.com/icoretech/airbroke/issues/1569)) ([6eae9fd](https://github.com/icoretech/airbroke/commit/6eae9fd8b8083033e4a6339c35c4bdb409227398))
- **tsconfig:** drop deprecated baseUrl ([e5b7727](https://github.com/icoretech/airbroke/commit/e5b772770ea9abfe952ac28e5a9306031573968c))

## [1.2.1](https://github.com/icoretech/airbroke/compare/v1.2.0...v1.2.1) (2026-03-23)

### Bug Fixes

- **deps:** update vercel ai sdk ([0633212](https://github.com/icoretech/airbroke/commit/06332127700a90b177c0d3c1f48929c37aee7fda))

## [1.2.0](https://github.com/icoretech/airbroke/compare/v1.1.102...v1.2.0) (2026-03-23)

### ⚠ BREAKING CHANGES

- **auth:** Authentication system replaced from NextAuth (next-auth) to Better Auth (better-auth).

### Features

- **auth:** add more configurable sign-in providers ([62ded80](https://github.com/icoretech/airbroke/commit/62ded80ddc1870a1b2c0410c610261a79ae8fb4a))
- **auth:** add salesforce and fusionauth providers ([4ec039d](https://github.com/icoretech/airbroke/commit/4ec039d0b533e18683dbaf98d0cdc9a5e1f60e56))
- **auth:** migrate from NextAuth to Better Auth ([3d60888](https://github.com/icoretech/airbroke/commit/3d60888f59ce97c90f4e3e0b9770a864a7e691e1))


### Bug Fixes

- **auth:** make trust host configurable ([cfd0c8a](https://github.com/icoretech/airbroke/commit/cfd0c8aa5c3c24452740a2ea387b0b2b69032d1d))
- **auth:** read signin providers at request time ([7abd547](https://github.com/icoretech/airbroke/commit/7abd547f1b8804e065cac10381b50a809b5167f2))
- **auth:** validate issuer URLs, improve sign-in error UX ([51ab61c](https://github.com/icoretech/airbroke/commit/51ab61c9c67b40acf598d3be967c4aded53ab221))
- avoid render-phase intake state sync ([a768a50](https://github.com/icoretech/airbroke/commit/a768a5004cb708283aefec4a73d15d43ffee5ff5))
- bound sentry envelope intake size ([12b9f99](https://github.com/icoretech/airbroke/commit/12b9f999a149385a3f00a41f91abee05405f1f04))
- cap completion prompt payloads ([a5eee5d](https://github.com/icoretech/airbroke/commit/a5eee5d851cc191da93b055e3847c06509e2cf5f))
- **ci:** add explicit quality gate before image builds ([7b53d7f](https://github.com/icoretech/airbroke/commit/7b53d7fcbcc088eb2f7792f59e7cd1aa0b86c3e2))
- **ci:** bootstrap prisma schema before spec gate ([a452dde](https://github.com/icoretech/airbroke/commit/a452dde602caa09da2b633181b6f17784d887c66))
- **deps:** update dependency next to v16.2.1 ([e549460](https://github.com/icoretech/airbroke/commit/e549460ceca6073f405d066496de6f17f3922c8e))
- **deps:** update dependency next to v16.2.1 ([4a867eb](https://github.com/icoretech/airbroke/commit/4a867eba6ffe7499cb41a6f29ddd5b729b0485cc))
- **deps:** update vercel ai sdk ([cef8983](https://github.com/icoretech/airbroke/commit/cef898343cc5e349a9788af81cf0eb1ce6a630b6))
- **deps:** update vercel ai sdk ([8e23692](https://github.com/icoretech/airbroke/commit/8e23692d618e3482518f800b4df19caeab5311d9))
- **deps:** update vercel ai sdk ([0b5ed39](https://github.com/icoretech/airbroke/commit/0b5ed3937f71f68844e01e8af677e6d776d3c88a))
- **deps:** update vercel ai sdk ([b801e2b](https://github.com/icoretech/airbroke/commit/b801e2b533829c3fb5e6a70a9ea21aac1361b3ea))
- harden mcp same-origin validation ([bd37ad1](https://github.com/icoretech/airbroke/commit/bd37ad14e336c3fa029ce619aa62e232ebbd9879))
- remove next dev inspect flag ([ce13034](https://github.com/icoretech/airbroke/commit/ce13034738c320e55f71a56ae6acc5229f69c10f))
- use sha256 for occurrence message hashes ([f285fa2](https://github.com/icoretech/airbroke/commit/f285fa298dce986a83ca7c74940a850217ebaff5))


### Miscellaneous Chores

- release 1.2.0 ([72d22fa](https://github.com/icoretech/airbroke/commit/72d22fae68ac670636c9f13497f23405e7e2dabd))

## [1.1.102](https://github.com/icoretech/airbroke/compare/v1.1.101...v1.1.102) (2026-03-20)

### Bug Fixes

- align project activity chart types ([37092af](https://github.com/icoretech/airbroke/commit/37092afe9426e651ee29bf48ec67730550e0e408))
- avoid loading sentry runtime on normal routes ([8a661a9](https://github.com/icoretech/airbroke/commit/8a661a95cde9c0b92537c66d5a7526a9acb02e68))
- defer occurrence layout rendering to request time ([c97c2e3](https://github.com/icoretech/airbroke/commit/c97c2e35d81d96452115e8ddb504b074e2226da1))
- **deps:** update sentry-javascript monorepo to v10.45.0 ([#1549](https://github.com/icoretech/airbroke/issues/1549)) ([59ce86d](https://github.com/icoretech/airbroke/commit/59ce86d91bbc0f59b9477a263cae99b990debd6c))
- invalidate cached project activity data ([2df85d4](https://github.com/icoretech/airbroke/commit/2df85d46daf1c6e0e91b6e86f4868de922bb2e0f))
- normalize edit form tip copy ([81542d7](https://github.com/icoretech/airbroke/commit/81542d7ffa6d95044d60bed6e71bad32a59740f9))
- remove redundant effect-driven ui state ([fa6cbf1](https://github.com/icoretech/airbroke/commit/fa6cbf1c4fa509193f63f793efbeb6b3509496f3))
- reset next dev output before boot ([08b770f](https://github.com/icoretech/airbroke/commit/08b770fad1f3fa294dcfd6785a3945d6a403819d))
- use stable chart gradient ids ([ebba9be](https://github.com/icoretech/airbroke/commit/ebba9be86d44643e3de86d73281791f871549146))

## [1.1.101](https://github.com/icoretech/airbroke/compare/v1.1.100...v1.1.101) (2026-03-19)

### Bug Fixes

- **deps:** update dependency @microlink/react-json-view to v1.31.11 ([#1540](https://github.com/icoretech/airbroke/issues/1540)) ([d5ed1f0](https://github.com/icoretech/airbroke/commit/d5ed1f02abe4e88f9c4737e688771105c983dafd))
- **deps:** update dependency @microlink/react-json-view to v1.31.12 ([#1545](https://github.com/icoretech/airbroke/issues/1545)) ([df6b0e8](https://github.com/icoretech/airbroke/commit/df6b0e860b70c41fd99f3e05a4199de7b420d7b8))
- **deps:** update dependency @microlink/react-json-view to v1.31.14 ([#1547](https://github.com/icoretech/airbroke/issues/1547)) ([567bd9b](https://github.com/icoretech/airbroke/commit/567bd9bd6891b5b87521564493b078b300203a96))
- **deps:** update dependency nanoid to v5.1.7 ([#1538](https://github.com/icoretech/airbroke/issues/1538)) ([05d039f](https://github.com/icoretech/airbroke/commit/05d039faa093f8c11fbd0525c87b2c066d66520c))
- **deps:** update dependency next to v16.1.7 ([#1542](https://github.com/icoretech/airbroke/issues/1542)) ([68a3aaf](https://github.com/icoretech/airbroke/commit/68a3aaf49c78a51df5c459f60fa2b8fbfd65035d))
- **deps:** update dependency next to v16.2.0 ([#1548](https://github.com/icoretech/airbroke/issues/1548)) ([cfb34a0](https://github.com/icoretech/airbroke/commit/cfb34a076a220d9ab37336d1f199e820ffac40db))
- **deps:** update sentry-javascript monorepo to v10.44.0 ([#1544](https://github.com/icoretech/airbroke/issues/1544)) ([ffda311](https://github.com/icoretech/airbroke/commit/ffda311868c16cb3bc93709c4a2c29769b399663))
- refresh project edit route after deleting notices ([86805d8](https://github.com/icoretech/airbroke/commit/86805d873752455b51aa81a409afaf215e7612c8))

## [1.1.100](https://github.com/icoretech/airbroke/compare/v1.1.99...v1.1.100) (2026-03-13)

### Bug Fixes

- **ci:** update biome to 2.4.7 ([c8f0d7b](https://github.com/icoretech/airbroke/commit/c8f0d7b6dd93e3f616a59957461b440c81a7173f))
- **deps:** make prisma 7.5 adapter-pg upgrade build clean ([01927c2](https://github.com/icoretech/airbroke/commit/01927c26100e02f14e8c44de8a185e641edfd444))
- **deps:** update dependency @microlink/react-json-view to v1.31.7 ([#1526](https://github.com/icoretech/airbroke/issues/1526)) ([6ae9bd2](https://github.com/icoretech/airbroke/commit/6ae9bd286d9bc9442295fe011cca09b1e9182947))
- **deps:** update dependency @microlink/react-json-view to v1.31.8 ([#1529](https://github.com/icoretech/airbroke/issues/1529)) ([fc745bc](https://github.com/icoretech/airbroke/commit/fc745bc2d65216b588c9e9566c9de51412477af9))
- redirect after deleting a project ([0260927](https://github.com/icoretech/airbroke/commit/026092758210a53445c76fb45d57d7a9c0555514))

## [1.1.99](https://github.com/icoretech/airbroke/compare/v1.1.98...v1.1.99) (2026-03-10)

### Bug Fixes

- **deps:** update dependency @microlink/react-json-view to v1.31.4 ([#1520](https://github.com/icoretech/airbroke/issues/1520)) ([57ff393](https://github.com/icoretech/airbroke/commit/57ff3939bf3283bea0e965fe6ca4def8c77054f3))
- **deps:** update dependency @microlink/react-json-view to v1.31.6 ([#1524](https://github.com/icoretech/airbroke/issues/1524)) ([165cb9b](https://github.com/icoretech/airbroke/commit/165cb9be4f074d136acfbff81ed6f7a8b948e230))
- **deps:** update sentry-javascript monorepo to v10.43.0 ([#1525](https://github.com/icoretech/airbroke/issues/1525)) ([cb1a54b](https://github.com/icoretech/airbroke/commit/cb1a54bc265332db40b6bc3000bebd2fac0f4e7b))

## [1.1.98](https://github.com/icoretech/airbroke/compare/v1.1.97...v1.1.98) (2026-03-07)

### Bug Fixes

- **deps:** update dependency @microlink/react-json-view to v1.31.1 ([#1512](https://github.com/icoretech/airbroke/issues/1512)) ([d064136](https://github.com/icoretech/airbroke/commit/d064136d1f5a7852722181fe25f5db376b582d3e))
- **deps:** update dependency @microlink/react-json-view to v1.31.3 ([#1518](https://github.com/icoretech/airbroke/issues/1518)) ([dd0b2ac](https://github.com/icoretech/airbroke/commit/dd0b2ac61b13e145d155c3e9af93cf2822dc9c12))
- **deps:** update dependency recharts to v3.8.0 ([#1517](https://github.com/icoretech/airbroke/issues/1517)) ([0e9ada4](https://github.com/icoretech/airbroke/commit/0e9ada4165532a7159ea1b555f1b16460545f7b7))

## [1.1.97](https://github.com/icoretech/airbroke/compare/v1.1.96...v1.1.97) (2026-03-05)

### Bug Fixes

- **deps:** update dependency @microlink/react-json-view to v1.30.2 ([ac46246](https://github.com/icoretech/airbroke/commit/ac462461975a4f82b7a24d31b3f48af20dff3947))
- **deps:** update dependency @microlink/react-json-view to v1.30.2 ([b6f4fb8](https://github.com/icoretech/airbroke/commit/b6f4fb8eea2fff4f4905934e361b58a220b7d207))
- **deps:** update dependency lucide-react to ^0.576.0 ([#1493](https://github.com/icoretech/airbroke/issues/1493)) ([42163d0](https://github.com/icoretech/airbroke/commit/42163d045d79fd11c365c274817443b1f722a434))
- **deps:** update dependency lucide-react to ^0.577.0 ([#1504](https://github.com/icoretech/airbroke/issues/1504)) ([736d884](https://github.com/icoretech/airbroke/commit/736d8848821f615f05721f77b1fc2f13fd23a64c))
- **deps:** update sentry-javascript monorepo to v10.41.0 ([#1495](https://github.com/icoretech/airbroke/issues/1495)) ([bc4c5d8](https://github.com/icoretech/airbroke/commit/bc4c5d8fd9a384a81984c6a3fd4d9b8fcc2a39c5))
- **deps:** update sentry-javascript monorepo to v10.42.0 ([#1502](https://github.com/icoretech/airbroke/issues/1502)) ([0a785dd](https://github.com/icoretech/airbroke/commit/0a785dd6495d348310dd9d07ca954e5b385c818e))
- **deps:** update vercel ai sdk ([#1498](https://github.com/icoretech/airbroke/issues/1498)) ([8fb3f90](https://github.com/icoretech/airbroke/commit/8fb3f901f6baffc5de07ce10797aa063cc4b7d49))
- **deps:** update vercel ai sdk ([#1503](https://github.com/icoretech/airbroke/issues/1503)) ([c653cd4](https://github.com/icoretech/airbroke/commit/c653cd4eddabf2c6bec24daf73ab9c40f0f5c48d))
- **deps:** update vercel ai sdk ([#1508](https://github.com/icoretech/airbroke/issues/1508)) ([627a57e](https://github.com/icoretech/airbroke/commit/627a57e97c52b2f3e2a9e2ff7fcb9e948745eff9))
- **signin:** replace cognito icon with FaAws ([16aeb43](https://github.com/icoretech/airbroke/commit/16aeb43dadfc30e3d809c56f07c29aeca186d8d9))

## [1.1.96](https://github.com/icoretech/airbroke/compare/v1.1.95...v1.1.96) (2026-03-01)

### Bug Fixes

- **deps:** update prisma monorepo to v7.4.2 ([#1488](https://github.com/icoretech/airbroke/issues/1488)) ([6e60d9c](https://github.com/icoretech/airbroke/commit/6e60d9c899f892b92a7693be497032483d8ed83d))
- **deps:** update vercel ai sdk ([#1482](https://github.com/icoretech/airbroke/issues/1482)) ([c1c6d67](https://github.com/icoretech/airbroke/commit/c1c6d6764c51c2349a09447bf547b5e30f6fe52c))
- **deps:** update vercel ai sdk ([#1485](https://github.com/icoretech/airbroke/issues/1485)) ([68b57f0](https://github.com/icoretech/airbroke/commit/68b57f0d837b09441025c6678107ec68eab11097))
- **deps:** update vercel ai sdk ([#1489](https://github.com/icoretech/airbroke/issues/1489)) ([ed223fa](https://github.com/icoretech/airbroke/commit/ed223fa88c739a12434431254426921e7a5cece3))
- **deps:** update vercel ai sdk ([#1490](https://github.com/icoretech/airbroke/issues/1490)) ([f8d47aa](https://github.com/icoretech/airbroke/commit/f8d47aa51dfe3b359eb85235ce60f852126ade2b))

## [1.1.95](https://github.com/icoretech/airbroke/compare/v1.1.94...v1.1.95) (2026-02-25)

### Bug Fixes

- **deps:** update dependency @ai-sdk/openai to v3.0.31 ([#1477](https://github.com/icoretech/airbroke/issues/1477)) ([dd89831](https://github.com/icoretech/airbroke/commit/dd89831de5ef31fd7338e383a3f39449fb81a12c))
- **deps:** update sentry-javascript monorepo to v10.40.0 ([#1479](https://github.com/icoretech/airbroke/issues/1479)) ([879b73e](https://github.com/icoretech/airbroke/commit/879b73e80acb460217b1c08b60e197df695e91a8))
- **deps:** update vercel ai sdk ([#1481](https://github.com/icoretech/airbroke/issues/1481)) ([18305b2](https://github.com/icoretech/airbroke/commit/18305b27e3763bf93d3a013d3f06efe2330881a3))

## [1.1.94](https://github.com/icoretech/airbroke/compare/v1.1.93...v1.1.94) (2026-02-21)

### Features

- **mcp:** switch to streamable transport and remove legacy SSE route ([aa0f3cd](https://github.com/icoretech/airbroke/commit/aa0f3cd15a5bab0e61257a4f5247694b916981c1))

## [1.1.93](https://github.com/icoretech/airbroke/compare/v1.1.92...v1.1.93) (2026-02-21)

### Features

- **mcp:** expand MCP API with search and rich outputs ([d23a76e](https://github.com/icoretech/airbroke/commit/d23a76ec300d39b052b4f83421dcae211e6706ab))


### Bug Fixes

- externalize @sentry/node in Next server bundle ([e8910a9](https://github.com/icoretech/airbroke/commit/e8910a9605feb58ec8350faa80de53411d3421ab))

## [1.1.92](https://github.com/icoretech/airbroke/compare/v1.1.91...v1.1.92) (2026-02-21)

### Bug Fixes

- **deps:** update dependency lucide-react to ^0.574.0 ([#1458](https://github.com/icoretech/airbroke/issues/1458)) ([8b47f12](https://github.com/icoretech/airbroke/commit/8b47f126ffc24b86b29897578bbe37f16eee18c6))
- **deps:** update dependency lucide-react to ^0.575.0 ([#1466](https://github.com/icoretech/airbroke/issues/1466)) ([a9a87c3](https://github.com/icoretech/airbroke/commit/a9a87c366e71664f796e2794cb776c0b48badd0d))
- **deps:** update prisma monorepo to v7.4.1 ([#1468](https://github.com/icoretech/airbroke/issues/1468)) ([dc9727b](https://github.com/icoretech/airbroke/commit/dc9727bc00dab310c2ae7a67f1473bc245681720))
- **deps:** update sentry-javascript monorepo to v10.39.0 ([#1454](https://github.com/icoretech/airbroke/issues/1454)) ([1104451](https://github.com/icoretech/airbroke/commit/1104451c4118034f25fbff1f8f7d0f335e7accd5))
- **deps:** update vercel ai sdk ([#1460](https://github.com/icoretech/airbroke/issues/1460)) ([738b85c](https://github.com/icoretech/airbroke/commit/738b85c1d7440a07583a6db9edc52ebd0b328030))
- **deps:** update vercel ai sdk ([#1463](https://github.com/icoretech/airbroke/issues/1463)) ([0dbdd21](https://github.com/icoretech/airbroke/commit/0dbdd214d252a389454840b88d37d569c13dd30f))
- **deps:** update vercel ai sdk ([#1469](https://github.com/icoretech/airbroke/issues/1469)) ([45aa381](https://github.com/icoretech/airbroke/commit/45aa38159136cf0232e85c7eba5b5551564ef669))
- **deps:** update vercel ai sdk ([#1471](https://github.com/icoretech/airbroke/issues/1471)) ([584638b](https://github.com/icoretech/airbroke/commit/584638bf54313bb2a391b24e0ac538a6f49e0ad7))

## [1.1.91](https://github.com/icoretech/airbroke/compare/v1.1.90...v1.1.91) (2026-02-14)

### Bug Fixes

- **deps:** update dependency lucide-react to ^0.564.0 ([#1449](https://github.com/icoretech/airbroke/issues/1449)) ([4219f1b](https://github.com/icoretech/airbroke/commit/4219f1b3cddd4c651f14fb8624ed6abd91eac17f))
- **deps:** update prisma monorepo to v7.4.0 ([#1444](https://github.com/icoretech/airbroke/issues/1444)) ([53978fc](https://github.com/icoretech/airbroke/commit/53978fc417faa4d94cb964305bfd73b1454acc0e))
- **deps:** update vercel ai sdk ([#1441](https://github.com/icoretech/airbroke/issues/1441)) ([64aa292](https://github.com/icoretech/airbroke/commit/64aa292383dcd672bb3feaf1edcb7159e1c8c688))
- **deps:** update vercel ai sdk ([#1446](https://github.com/icoretech/airbroke/issues/1446)) ([af253ea](https://github.com/icoretech/airbroke/commit/af253ea3a4db6600a3d2621a119719ad3f11a450))
- **deps:** update vercel ai sdk ([#1448](https://github.com/icoretech/airbroke/issues/1448)) ([29b06cc](https://github.com/icoretech/airbroke/commit/29b06ccbb3c34df6c2a08c66d1e05ffb796c5b05))
- **deps:** update vercel ai sdk ([#1450](https://github.com/icoretech/airbroke/issues/1450)) ([d0a668f](https://github.com/icoretech/airbroke/commit/d0a668ff8a7bd0ca2dbd855e07a36a9aab905edd))

## [1.1.90](https://github.com/icoretech/airbroke/compare/v1.1.89...v1.1.90) (2026-02-09)

### Bug Fixes

- **deps:** update vercel ai sdk ([#1421](https://github.com/icoretech/airbroke/issues/1421)) ([a384f6b](https://github.com/icoretech/airbroke/commit/a384f6b9558b318affc6624faa9cd8048dc26f9e))
- **deps:** update vercel ai sdk ([#1425](https://github.com/icoretech/airbroke/issues/1425)) ([4654711](https://github.com/icoretech/airbroke/commit/465471162240535407749da070adf34368960ee3))
- **deps:** update vercel ai sdk ([#1428](https://github.com/icoretech/airbroke/issues/1428)) ([7556e55](https://github.com/icoretech/airbroke/commit/7556e5584f675d319d5803f32c1c5284b4932c97))
- **deps:** update vercel ai sdk ([#1431](https://github.com/icoretech/airbroke/issues/1431)) ([7e2c781](https://github.com/icoretech/airbroke/commit/7e2c78193b580e0ec2d62296775afea0d277491a))
- **deps:** update vercel ai sdk ([#1432](https://github.com/icoretech/airbroke/issues/1432)) ([9456d61](https://github.com/icoretech/airbroke/commit/9456d61265f0b2525110ec08f5f802423e9f90cd))
- **deps:** update vercel ai sdk ([#1434](https://github.com/icoretech/airbroke/issues/1434)) ([46df88c](https://github.com/icoretech/airbroke/commit/46df88cf3c61f1e859086ea438298685481bd433))
- **deps:** update vercel ai sdk ([#1438](https://github.com/icoretech/airbroke/issues/1438)) ([1118931](https://github.com/icoretech/airbroke/commit/11189316b2546b4a952c93758b83ed746ac80906))

## [1.1.89](https://github.com/icoretech/airbroke/compare/v1.1.88...v1.1.89) (2026-02-01)

### Bug Fixes

- **deps:** update dependency lucide-react to ^0.563.0 ([#1399](https://github.com/icoretech/airbroke/issues/1399)) ([b7e2bd4](https://github.com/icoretech/airbroke/commit/b7e2bd456d255c3c07b3e5194ea1d227de92ee99))
- **deps:** update dependency next to v16.1.5 ([#1405](https://github.com/icoretech/airbroke/issues/1405)) ([f1bc151](https://github.com/icoretech/airbroke/commit/f1bc1513f7189a663c49f2baceab4797577a15db))
- **deps:** update dependency next to v16.1.6 ([#1409](https://github.com/icoretech/airbroke/issues/1409)) ([f7fc58a](https://github.com/icoretech/airbroke/commit/f7fc58a1918e855a344193a52155fbf561f849f6))
- **deps:** update react monorepo to v19.2.4 ([#1406](https://github.com/icoretech/airbroke/issues/1406)) ([44db04e](https://github.com/icoretech/airbroke/commit/44db04e11a76f56eb54dbec3ac7c38237bd9502d))
- **deps:** update sentry-javascript monorepo to v10.37.0 ([#1389](https://github.com/icoretech/airbroke/issues/1389)) ([f05d0ad](https://github.com/icoretech/airbroke/commit/f05d0ad80b2737572d7b16ce341a5bc2eceac5b7))
- **deps:** update sentry-javascript monorepo to v10.38.0 ([#1414](https://github.com/icoretech/airbroke/issues/1414)) ([bc161b9](https://github.com/icoretech/airbroke/commit/bc161b948012db687dfa2e5256ba31faf895389d))
- **deps:** update vercel ai sdk ([#1398](https://github.com/icoretech/airbroke/issues/1398)) ([fa56057](https://github.com/icoretech/airbroke/commit/fa560570ca08e929ad983d217edacca3cfac5db2))
- **deps:** update vercel ai sdk ([#1404](https://github.com/icoretech/airbroke/issues/1404)) ([1f10238](https://github.com/icoretech/airbroke/commit/1f102381f677750e27bfc87caf937eeec4ec42b1))
- **deps:** update vercel ai sdk ([#1408](https://github.com/icoretech/airbroke/issues/1408)) ([86e0eb7](https://github.com/icoretech/airbroke/commit/86e0eb72bf7168ff875544bb4762764a9507cdc3))
- **deps:** update vercel ai sdk ([#1410](https://github.com/icoretech/airbroke/issues/1410)) ([12fcb8c](https://github.com/icoretech/airbroke/commit/12fcb8c663efd7e147deb94a8adfbb3be53cbd31))
- **deps:** update vercel ai sdk ([#1412](https://github.com/icoretech/airbroke/issues/1412)) ([e7aa854](https://github.com/icoretech/airbroke/commit/e7aa8546f5d468c64d0e0c947242029a4b139672))
- **deps:** update vercel ai sdk ([#1413](https://github.com/icoretech/airbroke/issues/1413)) ([f86232e](https://github.com/icoretech/airbroke/commit/f86232ec3c44641402e5a689e3169b0391447354))
- **deps:** update vercel ai sdk ([#1415](https://github.com/icoretech/airbroke/issues/1415)) ([eedf2d7](https://github.com/icoretech/airbroke/commit/eedf2d7f0067928e33aac87af517728e819b8e4a))
- **deps:** update vercel ai sdk ([#1416](https://github.com/icoretech/airbroke/issues/1416)) ([b5f35ce](https://github.com/icoretech/airbroke/commit/b5f35cee6e0a38081ddef9a0d41ec1b21064f28e))

## [1.1.88](https://github.com/icoretech/airbroke/compare/v1.1.87...v1.1.88) (2026-01-22)

### Bug Fixes

- **deps:** update dependency @ai-sdk/openai to v3.0.1 ([#1307](https://github.com/icoretech/airbroke/issues/1307)) ([9acbe2a](https://github.com/icoretech/airbroke/commit/9acbe2ac13d24dd5a847b8184daa50c78f31416a))
- **deps:** update dependency @ai-sdk/openai to v3.0.10 ([#1361](https://github.com/icoretech/airbroke/issues/1361)) ([284e713](https://github.com/icoretech/airbroke/commit/284e713109121ca92ae732d7c97fb96d63225dbd))
- **deps:** update dependency @ai-sdk/openai to v3.0.11 ([#1366](https://github.com/icoretech/airbroke/issues/1366)) ([3e6ebd3](https://github.com/icoretech/airbroke/commit/3e6ebd32fe670760e6e374a78bd5a77c8ef130f1))
- **deps:** update dependency @ai-sdk/openai to v3.0.12 ([#1370](https://github.com/icoretech/airbroke/issues/1370)) ([b76d2f6](https://github.com/icoretech/airbroke/commit/b76d2f6f0f9675e0a840301d7119d355ac88c00f))
- **deps:** update dependency @ai-sdk/openai to v3.0.13 ([#1384](https://github.com/icoretech/airbroke/issues/1384)) ([93f975a](https://github.com/icoretech/airbroke/commit/93f975ab11a7372da8b0cb397fde9d7daff61838))
- **deps:** update dependency @ai-sdk/openai to v3.0.14 ([#1390](https://github.com/icoretech/airbroke/issues/1390)) ([694aabf](https://github.com/icoretech/airbroke/commit/694aabfcf0571b99c032357474b1b8dbc87b7730))
- **deps:** update dependency @ai-sdk/openai to v3.0.2 ([#1315](https://github.com/icoretech/airbroke/issues/1315)) ([a4ce0ba](https://github.com/icoretech/airbroke/commit/a4ce0ba5b7d53376f1022918298606b7e06c431a))
- **deps:** update dependency @ai-sdk/openai to v3.0.4 ([#1328](https://github.com/icoretech/airbroke/issues/1328)) ([f88010b](https://github.com/icoretech/airbroke/commit/f88010b1684e19f25848a20cf02ef0127e6abe24))
- **deps:** update dependency @ai-sdk/openai to v3.0.7 ([#1331](https://github.com/icoretech/airbroke/issues/1331)) ([87c2df8](https://github.com/icoretech/airbroke/commit/87c2df8f3c650810cbbc1dd0f0776b843e723099))
- **deps:** update dependency @ai-sdk/openai to v3.0.9 ([#1353](https://github.com/icoretech/airbroke/issues/1353)) ([aacd9fb](https://github.com/icoretech/airbroke/commit/aacd9fbecccf637515e11ebb2c594ef161509ebf))
- **deps:** update dependency @ai-sdk/react to v3.0.1 ([#1308](https://github.com/icoretech/airbroke/issues/1308)) ([8847125](https://github.com/icoretech/airbroke/commit/8847125c1ea5f47791acbc67b8ca2a30d48584eb))
- **deps:** update dependency @ai-sdk/react to v3.0.11 ([#1329](https://github.com/icoretech/airbroke/issues/1329)) ([eab6ba2](https://github.com/icoretech/airbroke/commit/eab6ba20c9d5a3a3672ba7913519eadb7edca750))
- **deps:** update dependency @ai-sdk/react to v3.0.14 ([#1332](https://github.com/icoretech/airbroke/issues/1332)) ([94d9777](https://github.com/icoretech/airbroke/commit/94d9777e3d96a471a8c5d1a3f4dd09132f8d1888))
- **deps:** update dependency @ai-sdk/react to v3.0.19 ([#1336](https://github.com/icoretech/airbroke/issues/1336)) ([cdef6ce](https://github.com/icoretech/airbroke/commit/cdef6ce5ba99d8fa8ad25c4c692141dff7052ef6))
- **deps:** update dependency @ai-sdk/react to v3.0.20 ([#1338](https://github.com/icoretech/airbroke/issues/1338)) ([9a5ee19](https://github.com/icoretech/airbroke/commit/9a5ee197572de4a576c9d486e06afcc9d8af869e))
- **deps:** update dependency @ai-sdk/react to v3.0.23 ([#1340](https://github.com/icoretech/airbroke/issues/1340)) ([7354996](https://github.com/icoretech/airbroke/commit/7354996ed721912d5b7e0ea136a93df23042dae2))
- **deps:** update dependency @ai-sdk/react to v3.0.26 ([#1342](https://github.com/icoretech/airbroke/issues/1342)) ([e8f9f0e](https://github.com/icoretech/airbroke/commit/e8f9f0e00fe9672c3308a402fa88e482361a7f15))
- **deps:** update dependency @ai-sdk/react to v3.0.29 ([#1347](https://github.com/icoretech/airbroke/issues/1347)) ([e922305](https://github.com/icoretech/airbroke/commit/e9223057d8cecd5bb91cb5c2f3cb21d3150619b6))
- **deps:** update dependency @ai-sdk/react to v3.0.3 ([#1312](https://github.com/icoretech/airbroke/issues/1312)) ([980675f](https://github.com/icoretech/airbroke/commit/980675f610fa8b659f8eb1da2f6a3b934dbe05ad))
- **deps:** update dependency @ai-sdk/react to v3.0.33 ([#1354](https://github.com/icoretech/airbroke/issues/1354)) ([041378c](https://github.com/icoretech/airbroke/commit/041378c2202f321c47514cf9195135a6121f0427))
- **deps:** update dependency @ai-sdk/react to v3.0.35 ([#1360](https://github.com/icoretech/airbroke/issues/1360)) ([18d797c](https://github.com/icoretech/airbroke/commit/18d797caf75e8cad7cc73e5aca678a5605ceb3b4))
- **deps:** update dependency @ai-sdk/react to v3.0.37 ([#1362](https://github.com/icoretech/airbroke/issues/1362)) ([9541ae4](https://github.com/icoretech/airbroke/commit/9541ae4e6c6c5a14887548bcf04035848eafd11d))
- **deps:** update dependency @ai-sdk/react to v3.0.39 ([#1367](https://github.com/icoretech/airbroke/issues/1367)) ([9d05d92](https://github.com/icoretech/airbroke/commit/9d05d92670ec364d04589385c14eba4c31c6dbf6))
- **deps:** update dependency @ai-sdk/react to v3.0.40 ([#1371](https://github.com/icoretech/airbroke/issues/1371)) ([6306a8d](https://github.com/icoretech/airbroke/commit/6306a8d9cb567fdf2cf26ff9aeaec97171db20b3))
- **deps:** update dependency @ai-sdk/react to v3.0.41 ([#1372](https://github.com/icoretech/airbroke/issues/1372)) ([275dab2](https://github.com/icoretech/airbroke/commit/275dab223389d6273f427f909fd7b8ad39260a6a))
- **deps:** update dependency @ai-sdk/react to v3.0.43 ([#1377](https://github.com/icoretech/airbroke/issues/1377)) ([68f82b8](https://github.com/icoretech/airbroke/commit/68f82b8bbebe86ec33ccd244ac6feef9e690f142))
- **deps:** update dependency @ai-sdk/react to v3.0.44 ([#1381](https://github.com/icoretech/airbroke/issues/1381)) ([8f6171a](https://github.com/icoretech/airbroke/commit/8f6171ac71c9f794c76e621af117175a128ddf58))
- **deps:** update dependency @ai-sdk/react to v3.0.46 ([#1385](https://github.com/icoretech/airbroke/issues/1385)) ([6f94fe9](https://github.com/icoretech/airbroke/commit/6f94fe936b7064fdf6eeefb3b97e06cb4189216e))
- **deps:** update dependency @ai-sdk/react to v3.0.5 ([#1316](https://github.com/icoretech/airbroke/issues/1316)) ([2deaf10](https://github.com/icoretech/airbroke/commit/2deaf107d12c997a83e5ee583f60d08f324bf72c))
- **deps:** update dependency @ai-sdk/react to v3.0.6 ([#1320](https://github.com/icoretech/airbroke/issues/1320)) ([f11971b](https://github.com/icoretech/airbroke/commit/f11971bf2fd402f0f199ca2de6968575841f934b))
- **deps:** update dependency @ai-sdk/react to v3.0.7 ([#1326](https://github.com/icoretech/airbroke/issues/1326)) ([b09683f](https://github.com/icoretech/airbroke/commit/b09683f06ca90c6668f95baa372e1cb28c69b1f4))
- **deps:** update dependency @microlink/react-json-view to v1.27.1 ([#1350](https://github.com/icoretech/airbroke/issues/1350)) ([13ccd4a](https://github.com/icoretech/airbroke/commit/13ccd4acd038aa92f6b57be2b5f7571d713ed556))
- **deps:** update dependency ai to v6.0.1 ([#1309](https://github.com/icoretech/airbroke/issues/1309)) ([4251047](https://github.com/icoretech/airbroke/commit/4251047d09798af47fb1b62753daf17fd2d37550))
- **deps:** update dependency ai to v6.0.11 ([#1330](https://github.com/icoretech/airbroke/issues/1330)) ([471bcee](https://github.com/icoretech/airbroke/commit/471bcee3a686c8cab5a076bb16659e338a62c3a0))
- **deps:** update dependency ai to v6.0.14 ([#1333](https://github.com/icoretech/airbroke/issues/1333)) ([6260cb4](https://github.com/icoretech/airbroke/commit/6260cb48457d888bc99986f102e9c6a5115f05b3))
- **deps:** update dependency ai to v6.0.23 ([#1337](https://github.com/icoretech/airbroke/issues/1337)) ([4debc92](https://github.com/icoretech/airbroke/commit/4debc92640edeb5aaa164a7a7fc9edc1220ddf9f))
- **deps:** update dependency ai to v6.0.27 ([#1343](https://github.com/icoretech/airbroke/issues/1343)) ([735efd5](https://github.com/icoretech/airbroke/commit/735efd57fbbd422b8bc115a9ec9ce87bbc049d43))
- **deps:** update dependency ai to v6.0.3 ([#1313](https://github.com/icoretech/airbroke/issues/1313)) ([923f94f](https://github.com/icoretech/airbroke/commit/923f94f3777ee9f6753a72bb26f01cf5aa4cbe7b))
- **deps:** update dependency ai to v6.0.33 ([#1355](https://github.com/icoretech/airbroke/issues/1355)) ([7d9b3c2](https://github.com/icoretech/airbroke/commit/7d9b3c2f1bf5b21b2fac7139be6fb8b7ec2a0bfa))
- **deps:** update dependency ai to v6.0.35 ([#1363](https://github.com/icoretech/airbroke/issues/1363)) ([f05c453](https://github.com/icoretech/airbroke/commit/f05c453045db0ff7f2fdeed2129632ca2fce5731))
- **deps:** update dependency ai to v6.0.39 ([#1368](https://github.com/icoretech/airbroke/issues/1368)) ([0e57b85](https://github.com/icoretech/airbroke/commit/0e57b85aa36bb8bcdca4d3d7178d45698d896586))
- **deps:** update dependency ai to v6.0.42 ([#1378](https://github.com/icoretech/airbroke/issues/1378)) ([bf308fb](https://github.com/icoretech/airbroke/commit/bf308fb38a21851573200b5851e4c08ce0538bfd))
- **deps:** update dependency ai to v6.0.5 ([#1317](https://github.com/icoretech/airbroke/issues/1317)) ([41b010e](https://github.com/icoretech/airbroke/commit/41b010e688be317e71ac6db95019a7ef768d6e39))
- **deps:** update dependency ai to v6.0.6 ([#1321](https://github.com/icoretech/airbroke/issues/1321)) ([235ac17](https://github.com/icoretech/airbroke/commit/235ac1725679cb02175cd564ecf8866447b37dcb))
- **deps:** update dependency ai to v6.0.7 ([#1327](https://github.com/icoretech/airbroke/issues/1327)) ([380e519](https://github.com/icoretech/airbroke/commit/380e519a5c40f54e701b892b419f54f03a376d33))
- **deps:** update dependency next to v16.1.2 ([#1365](https://github.com/icoretech/airbroke/issues/1365)) ([f135d8e](https://github.com/icoretech/airbroke/commit/f135d8e14798db7c1fe5f2ccbbfae84e0b162195))
- **deps:** update dependency next to v16.1.3 ([#1373](https://github.com/icoretech/airbroke/issues/1373)) ([1957ed2](https://github.com/icoretech/airbroke/commit/1957ed211fc5385d429fa5ff2a66c3fdf7392702))
- **deps:** update dependency next to v16.1.4 ([#1380](https://github.com/icoretech/airbroke/issues/1380)) ([5728498](https://github.com/icoretech/airbroke/commit/57284982cf44ffd0b94ddf25cb87c7cbaf237192))
- **deps:** update dependency zod to v4.3.2 ([#1318](https://github.com/icoretech/airbroke/issues/1318)) ([2a350a1](https://github.com/icoretech/airbroke/commit/2a350a18f9ab03e9268a437652e066d2669d70b8))
- **deps:** update dependency zod to v4.3.4 ([#1319](https://github.com/icoretech/airbroke/issues/1319)) ([2820aea](https://github.com/icoretech/airbroke/commit/2820aead6822f4ce4ae8b70875c8fb6dc5291420))
- **deps:** update dependency zod to v4.3.5 ([#1323](https://github.com/icoretech/airbroke/issues/1323)) ([305998c](https://github.com/icoretech/airbroke/commit/305998cc1ae9e5ac5b60443b6b482d842a20e0c7))
- **deps:** update sentry-javascript monorepo to v10.33.0 ([#1356](https://github.com/icoretech/airbroke/issues/1356)) ([ebab76b](https://github.com/icoretech/airbroke/commit/ebab76b091c4101634f037fefa2c262eca27cbb3))
- **deps:** update sentry-javascript monorepo to v10.34.0 ([#1364](https://github.com/icoretech/airbroke/issues/1364)) ([65adb60](https://github.com/icoretech/airbroke/commit/65adb60af1e2520b35ad597cc6c6a358191b3ddc))
- **deps:** update sentry-javascript monorepo to v10.35.0 ([#1379](https://github.com/icoretech/airbroke/issues/1379)) ([9ae5780](https://github.com/icoretech/airbroke/commit/9ae5780461b67044972a688b448af7821400ef44))

## [1.1.87](https://github.com/icoretech/airbroke/compare/v1.1.86...v1.1.87) (2025-12-22)

### Bug Fixes

- **deps:** align ai sdk versions ([82315ab](https://github.com/icoretech/airbroke/commit/82315ab46f13f152ac9f0ab301090449513ec667))
- **deps:** bump next to 16.1.1 ([ed74a4b](https://github.com/icoretech/airbroke/commit/ed74a4bba12b09313ea8d32231cd81a45d948b9d))

## [1.1.86](https://github.com/icoretech/airbroke/compare/v1.1.85...v1.1.86) (2025-12-20)

### Bug Fixes

- **deps:** update dependency @ai-sdk/react to v2.0.118 ([#1299](https://github.com/icoretech/airbroke/issues/1299)) ([cdfdc1a](https://github.com/icoretech/airbroke/commit/cdfdc1a9c17c84cc323e0b6fa0ddbd57b5291269))
- **deps:** update dependency ai to v5.0.116 ([#1261](https://github.com/icoretech/airbroke/issues/1261)) ([242097b](https://github.com/icoretech/airbroke/commit/242097ba80b81088f7cbf712adf36f420e5636b0))

## [1.1.85](https://github.com/icoretech/airbroke/compare/v1.1.84...v1.1.85) (2025-12-19)

### Bug Fixes

- **deps:** update dependency next to v16.1.0 ([#1229](https://github.com/icoretech/airbroke/issues/1229)) ([f92bf53](https://github.com/icoretech/airbroke/commit/f92bf5382af29e4ef053cca19865c6219f9e407e))
- **deps:** update sentry-javascript monorepo to v10.32.1 ([#1296](https://github.com/icoretech/airbroke/issues/1296)) ([3b7c08a](https://github.com/icoretech/airbroke/commit/3b7c08a90dbd249b65292967bcf9d22b93bfd064))

## [1.1.84](https://github.com/icoretech/airbroke/compare/v1.1.83...v1.1.84) (2025-12-17)

### Bug Fixes

- **api:** add CORS for Sentry envelope ([94fd502](https://github.com/icoretech/airbroke/commit/94fd50274cbbe7ed9be3d9a1eb35add078ba3138))
- **api:** correct OPTIONS handler signature ([cedadcc](https://github.com/icoretech/airbroke/commit/cedadccdbecc2f0d9912b1dcb2b65180b70b8f87))
- **render:** default CORS origins for blueprint ([0cec35e](https://github.com/icoretech/airbroke/commit/0cec35e6c3ff31312faff5d86220b2bdb632e7a2))
- **render:** make blueprint free-tier compatible ([f2ef307](https://github.com/icoretech/airbroke/commit/f2ef3074f501391828072f09b052c3f9b2139a45))

## [1.1.83](https://github.com/icoretech/airbroke/compare/v1.1.82...v1.1.83) (2025-12-17)

### Features

- **sentry:** add sentry integrations ([1f22b66](https://github.com/icoretech/airbroke/commit/1f22b6640c1b700f66a9c481e39c2e0d47a3cdcf))
- **sentry:** add sentry support ([8213a3b](https://github.com/icoretech/airbroke/commit/8213a3bbe90c359c0b4548f344f0366f1a0f274b))
- **sentry:** rework danger zone for sentry ([45ed77d](https://github.com/icoretech/airbroke/commit/45ed77dfda37508bf7077628398b01397b2afbf3))


### Bug Fixes

- **deps:** update dependency @ai-sdk/openai to v2.0.87 ([#1260](https://github.com/icoretech/airbroke/issues/1260)) ([179f463](https://github.com/icoretech/airbroke/commit/179f463825230a5a2b5654667744e5864d4787ed))
- **deps:** update dependency zod to v4.2.1 ([#1262](https://github.com/icoretech/airbroke/issues/1262)) ([813d782](https://github.com/icoretech/airbroke/commit/813d782fa6aeaf65fdee7e6eeb11e0e716453127))
- **intake:** Accept Content-Type: text/plain;charset=UTF-8 in the Airbrake intake ([4db3ca0](https://github.com/icoretech/airbroke/commit/4db3ca0961aedfecf64616b452c43e2cb9835103))
- **ui:** fixes ([5b259e4](https://github.com/icoretech/airbroke/commit/5b259e411d486390eab6ce26c0b7e6ba02073d4e))

## [1.1.82](https://github.com/icoretech/airbroke/compare/v1.1.81...v1.1.82) (2025-12-15)

### Bug Fixes

- **projects:** sort by organization ([271d6b9](https://github.com/icoretech/airbroke/commit/271d6b9d9d186231cb295e93211c68021cdca6ec))
- **ui:** avoid conditional hooks in TopbarSearch ([c810c19](https://github.com/icoretech/airbroke/commit/c810c19e6198708bd6a5510d5f2f09c7c013c747))
- **ui:** revalidate project updates ([80f9e4d](https://github.com/icoretech/airbroke/commit/80f9e4de801dea2a20d70023fb0a02f9e1550847))

## [1.1.81](https://github.com/icoretech/airbroke/compare/v1.1.80...v1.1.81) (2025-12-15)

### Features

- shadcn UI migration + platform upgrades ([831f715](https://github.com/icoretech/airbroke/commit/831f715f8076bbf31bb962619e02badeca1f3283))


### Bug Fixes

- **deps:** update dependency @ai-sdk/openai to v1.3.10 ([#1156](https://github.com/icoretech/airbroke/issues/1156)) ([5e0134d](https://github.com/icoretech/airbroke/commit/5e0134d5786ebd3d8e423fd6ecb7fe0ae598b01c))
- **deps:** update dependency @ai-sdk/openai to v1.3.12 ([#1164](https://github.com/icoretech/airbroke/issues/1164)) ([0f3f473](https://github.com/icoretech/airbroke/commit/0f3f4735f237238495ed79f5ccce292c41df2f14))
- **deps:** update dependency @ai-sdk/openai to v1.3.13 ([#1170](https://github.com/icoretech/airbroke/issues/1170)) ([6d01b9b](https://github.com/icoretech/airbroke/commit/6d01b9bf31cacba3a8fa37ac8225e77b1c0396fa))
- **deps:** update dependency @ai-sdk/openai to v1.3.15 ([#1172](https://github.com/icoretech/airbroke/issues/1172)) ([540d422](https://github.com/icoretech/airbroke/commit/540d422e448da7c874d6ac40538283dcc7b6bbc4))
- **deps:** update dependency @ai-sdk/openai to v1.3.16 ([#1175](https://github.com/icoretech/airbroke/issues/1175)) ([18e3735](https://github.com/icoretech/airbroke/commit/18e3735ddf6110711750746b8bbddbe28b22a918))
- **deps:** update dependency @ai-sdk/openai to v1.3.17 ([#1182](https://github.com/icoretech/airbroke/issues/1182)) ([86ba075](https://github.com/icoretech/airbroke/commit/86ba075d734dbc03cb3c0e161b04e4a6a26ea60a))
- **deps:** update dependency @ai-sdk/openai to v1.3.18 ([#1183](https://github.com/icoretech/airbroke/issues/1183)) ([0432d52](https://github.com/icoretech/airbroke/commit/0432d5205854cab5fe899914d24212a0233d697a))
- **deps:** update dependency @ai-sdk/openai to v1.3.20 ([#1186](https://github.com/icoretech/airbroke/issues/1186)) ([0752f03](https://github.com/icoretech/airbroke/commit/0752f03fae8ab0a60e0148a2b1fe531858e639f2))
- **deps:** update dependency @ai-sdk/openai to v1.3.22 ([#1192](https://github.com/icoretech/airbroke/issues/1192)) ([8caf9a7](https://github.com/icoretech/airbroke/commit/8caf9a7f983fd209157756e59d255e0c0691938b))
- **deps:** update dependency @ai-sdk/openai to v1.3.23 ([#1237](https://github.com/icoretech/airbroke/issues/1237)) ([ed22692](https://github.com/icoretech/airbroke/commit/ed226926b7ce49a8d975087dbef496ee86eb60d3))
- **deps:** update dependency @ai-sdk/openai to v1.3.24 ([#1247](https://github.com/icoretech/airbroke/issues/1247)) ([750c339](https://github.com/icoretech/airbroke/commit/750c339f9ea67a3e510734eb6b20b219619e2a77))
- **deps:** update dependency @ai-sdk/openai to v1.3.6 ([#1125](https://github.com/icoretech/airbroke/issues/1125)) ([9238d62](https://github.com/icoretech/airbroke/commit/9238d62e81f78adf6e33ae0649707ae7ee30af67))
- **deps:** update dependency @ai-sdk/openai to v1.3.7 ([#1136](https://github.com/icoretech/airbroke/issues/1136)) ([3dc0294](https://github.com/icoretech/airbroke/commit/3dc02942a5123c152c996cd56b9f3acfb5ef3009))
- **deps:** update dependency @ai-sdk/openai to v1.3.9 ([#1147](https://github.com/icoretech/airbroke/issues/1147)) ([73d2eb1](https://github.com/icoretech/airbroke/commit/73d2eb13fec4a386b9fefd1fe261ddb5a921842f))
- **deps:** update dependency @auth/prisma-adapter to v2.10.0 ([#1249](https://github.com/icoretech/airbroke/issues/1249)) ([f070bbe](https://github.com/icoretech/airbroke/commit/f070bbe441e4b63320d1421e781f1f0b29a8ee00))
- **deps:** update dependency @auth/prisma-adapter to v2.11.0 ([#1279](https://github.com/icoretech/airbroke/issues/1279)) ([5db3ec3](https://github.com/icoretech/airbroke/commit/5db3ec3878046a00eae4ee5f554bb912e18c1451))
- **deps:** update dependency @auth/prisma-adapter to v2.9.1 ([#1057](https://github.com/icoretech/airbroke/issues/1057)) ([2fea84f](https://github.com/icoretech/airbroke/commit/2fea84fb75435ec22431053f35e4e45e66d712c6))
- **deps:** update dependency @headlessui/react to v2.2.1 ([#1137](https://github.com/icoretech/airbroke/issues/1137)) ([a07ac32](https://github.com/icoretech/airbroke/commit/a07ac3248954f6dd0c89b11d3b711dfb515218ea))
- **deps:** update dependency @headlessui/react to v2.2.2 ([#1176](https://github.com/icoretech/airbroke/issues/1176)) ([e5206c2](https://github.com/icoretech/airbroke/commit/e5206c20f0c3eeed06a1c63da922a46ed9d60b30))
- **deps:** update dependency @headlessui/react to v2.2.4 ([#1193](https://github.com/icoretech/airbroke/issues/1193)) ([adce34a](https://github.com/icoretech/airbroke/commit/adce34a9f2d5e83a55470cdff7edc6711ef44377))
- **deps:** update dependency @headlessui/react to v2.2.7 ([#1238](https://github.com/icoretech/airbroke/issues/1238)) ([5e8f71c](https://github.com/icoretech/airbroke/commit/5e8f71cf3dd4cee72ff03d99c6b23ca910a7c439))
- **deps:** update dependency @headlessui/react to v2.2.8 ([#1265](https://github.com/icoretech/airbroke/issues/1265)) ([5f7ed79](https://github.com/icoretech/airbroke/commit/5f7ed79edbef58f2622f08a49835a2494d0b46bc))
- **deps:** update dependency @headlessui/react to v2.2.9 ([#1272](https://github.com/icoretech/airbroke/issues/1272)) ([4bb4480](https://github.com/icoretech/airbroke/commit/4bb44807227909c5570f10938921d95112653b6b))
- **deps:** update dependency @microlink/react-json-view to v1.26.2 ([#1194](https://github.com/icoretech/airbroke/issues/1194)) ([3a07d8b](https://github.com/icoretech/airbroke/commit/3a07d8b20e27dd99124779661d67192179f56135))
- **deps:** update dependency @microlink/react-json-view to v1.27.0 ([#1250](https://github.com/icoretech/airbroke/issues/1250)) ([4ecb296](https://github.com/icoretech/airbroke/commit/4ecb296c2160ed16fe98c9507d9d737268ee6312))
- **deps:** update dependency ai to v4.2.10 ([#1126](https://github.com/icoretech/airbroke/issues/1126)) ([6ffcde5](https://github.com/icoretech/airbroke/commit/6ffcde5699e4d2498388c5ef955258a72a12d456))
- **deps:** update dependency ai to v4.2.11 ([#1134](https://github.com/icoretech/airbroke/issues/1134)) ([9153e6a](https://github.com/icoretech/airbroke/commit/9153e6ade84fe71142ce4e17e33433a9275be88a))
- **deps:** update dependency ai to v4.3.1 ([#1140](https://github.com/icoretech/airbroke/issues/1140)) ([c281df5](https://github.com/icoretech/airbroke/commit/c281df576649a85ca79f387996a04fd89b84e318))
- **deps:** update dependency ai to v4.3.10 ([#1187](https://github.com/icoretech/airbroke/issues/1187)) ([e266180](https://github.com/icoretech/airbroke/commit/e2661807b37b2bc2fa5a4cdcf3b0d532844eab08))
- **deps:** update dependency ai to v4.3.16 ([#1195](https://github.com/icoretech/airbroke/issues/1195)) ([0c98844](https://github.com/icoretech/airbroke/commit/0c988443501f88cc605167e66875d563890c2631))
- **deps:** update dependency ai to v4.3.19 ([#1239](https://github.com/icoretech/airbroke/issues/1239)) ([efc6d18](https://github.com/icoretech/airbroke/commit/efc6d187a70f267782060946d31d390139bc4353))
- **deps:** update dependency ai to v4.3.2 ([#1142](https://github.com/icoretech/airbroke/issues/1142)) ([9954ad6](https://github.com/icoretech/airbroke/commit/9954ad6faeeee95ab80c22bab2d6715c166e2beb))
- **deps:** update dependency ai to v4.3.4 ([#1148](https://github.com/icoretech/airbroke/issues/1148)) ([bfd9e15](https://github.com/icoretech/airbroke/commit/bfd9e1520fb427c0ac21a4d07510f248489e524d))
- **deps:** update dependency ai to v4.3.5 ([#1158](https://github.com/icoretech/airbroke/issues/1158)) ([3567c9c](https://github.com/icoretech/airbroke/commit/3567c9c5447d20d83bbf97171f6c329dad03f5a3))
- **deps:** update dependency ai to v4.3.6 ([#1165](https://github.com/icoretech/airbroke/issues/1165)) ([ea6d9ef](https://github.com/icoretech/airbroke/commit/ea6d9efb0830b0237a8b5d2d6866e19cda112e9c))
- **deps:** update dependency ai to v4.3.7 ([#1167](https://github.com/icoretech/airbroke/issues/1167)) ([75abefb](https://github.com/icoretech/airbroke/commit/75abefb13d46495e8c1623dc65e89a759fbb79ef))
- **deps:** update dependency ai to v4.3.8 ([#1171](https://github.com/icoretech/airbroke/issues/1171)) ([9b83dbf](https://github.com/icoretech/airbroke/commit/9b83dbfdabb44432d0154059d660784fce8bba36))
- **deps:** update dependency ai to v4.3.9 ([#1173](https://github.com/icoretech/airbroke/issues/1173)) ([8659a07](https://github.com/icoretech/airbroke/commit/8659a0768f112f7f568ab64c9b33527211f5090c))
- **deps:** update dependency chart.js to v4.4.9 ([#1169](https://github.com/icoretech/airbroke/issues/1169)) ([5209ff9](https://github.com/icoretech/airbroke/commit/5209ff9ce4e2e263800e732787907453e3603f81))
- **deps:** update dependency chart.js to v4.5.0 ([#1255](https://github.com/icoretech/airbroke/issues/1255)) ([1ad341f](https://github.com/icoretech/airbroke/commit/1ad341f30fcbe24e96fcfa307d89b1c7d61510f5))
- **deps:** update dependency chart.js to v4.5.1 ([#1282](https://github.com/icoretech/airbroke/issues/1282)) ([481afe2](https://github.com/icoretech/airbroke/commit/481afe28ab4b9d5d209ce6ff3e75f387f35618ae))
- **deps:** update dependency nanoid to v5.1.6 ([#1269](https://github.com/icoretech/airbroke/issues/1269)) ([ede3520](https://github.com/icoretech/airbroke/commit/ede3520148032a4867f365cd0ffe567a8693920e))
- **deps:** update dependency next to v15.4.0-canary.52 ([#1205](https://github.com/icoretech/airbroke/issues/1205)) ([9272b04](https://github.com/icoretech/airbroke/commit/9272b047b817f2e7a4215a26bcac7cbb46399094))
- **deps:** update dependency next to v15.4.0-canary.53 ([#1207](https://github.com/icoretech/airbroke/issues/1207)) ([d5cea29](https://github.com/icoretech/airbroke/commit/d5cea2936fabbdb5ff7e76be541962b44faa909e))
- **deps:** update dependency react-syntax-highlighter to v15.6.6 ([#1253](https://github.com/icoretech/airbroke/issues/1253)) ([2df4209](https://github.com/icoretech/airbroke/commit/2df4209f58a162f8bb438ab4a6b1540e9a2285a7))
- **deps:** update dependency zod to v3.24.3 ([#1174](https://github.com/icoretech/airbroke/issues/1174)) ([477cbbf](https://github.com/icoretech/airbroke/commit/477cbbfc87d8a131e930f87a13ce98ec1e17bdc6))
- **deps:** update dependency zod to v3.25.20 ([#1198](https://github.com/icoretech/airbroke/issues/1198)) ([0857ce5](https://github.com/icoretech/airbroke/commit/0857ce56de066ecad47294505ca3c9141d252038))
- **deps:** update dependency zod to v3.25.21 ([#1200](https://github.com/icoretech/airbroke/issues/1200)) ([9485c80](https://github.com/icoretech/airbroke/commit/9485c803a0b9e9b525161b9c8b82b30a8d44651a))
- **deps:** update dependency zod to v3.25.28 ([#1202](https://github.com/icoretech/airbroke/issues/1202)) ([70609b5](https://github.com/icoretech/airbroke/commit/70609b598303168f854ab73b918ad3e113d899b0))
- **deps:** update dependency zod to v3.25.30 ([#1206](https://github.com/icoretech/airbroke/issues/1206)) ([d80cac1](https://github.com/icoretech/airbroke/commit/d80cac13db11c6e83aeda4d45657b59a27164a61))
- **deps:** update dependency zod to v3.25.32 ([#1211](https://github.com/icoretech/airbroke/issues/1211)) ([ecded5e](https://github.com/icoretech/airbroke/commit/ecded5eda58c6087904dcede2472ee77d2197c14))
- **deps:** update dependency zod to v3.25.34 ([#1213](https://github.com/icoretech/airbroke/issues/1213)) ([a8679f3](https://github.com/icoretech/airbroke/commit/a8679f31a659780af02d8a373af4d3f3439bd316))
- **deps:** update dependency zod to v3.25.42 ([#1216](https://github.com/icoretech/airbroke/issues/1216)) ([99d91c8](https://github.com/icoretech/airbroke/commit/99d91c8da2bc990c3f8f6d6dec9e03d236f6c945))
- **deps:** update dependency zod to v3.25.46 ([#1222](https://github.com/icoretech/airbroke/issues/1222)) ([869f2c3](https://github.com/icoretech/airbroke/commit/869f2c3925b7cd19a0793490622086293e58330c))
- **deps:** update dependency zod to v3.25.47 ([#1225](https://github.com/icoretech/airbroke/issues/1225)) ([dbff416](https://github.com/icoretech/airbroke/commit/dbff416d27da5ad1a84d967c373e9a5b52bd80f6))
- **deps:** update dependency zod to v3.25.48 ([#1226](https://github.com/icoretech/airbroke/issues/1226)) ([43a3c93](https://github.com/icoretech/airbroke/commit/43a3c93fde7f66ee77f15dcf5f6c7b299a770329))
- **deps:** update dependency zod to v3.25.49 ([#1228](https://github.com/icoretech/airbroke/issues/1228)) ([7b9a628](https://github.com/icoretech/airbroke/commit/7b9a6281bb13a4c73135d8ecba671f1a1e1e6f5d))
- **deps:** update dependency zod to v3.25.76 ([#1240](https://github.com/icoretech/airbroke/issues/1240)) ([c9e028d](https://github.com/icoretech/airbroke/commit/c9e028dc7a99ff7293c2e5675f130ba608392848))
- **deps:** update nextjs monorepo to v15.3.0-canary.26 ([#1122](https://github.com/icoretech/airbroke/issues/1122)) ([1127597](https://github.com/icoretech/airbroke/commit/1127597724bf0662ce9bf03457687479fe82a28f))
- **deps:** update nextjs monorepo to v15.3.0-canary.29 ([#1129](https://github.com/icoretech/airbroke/issues/1129)) ([aa085f0](https://github.com/icoretech/airbroke/commit/aa085f0952373de43626460f4431a3a3ca1c5924))
- **deps:** update nextjs monorepo to v15.3.0-canary.31 ([#1133](https://github.com/icoretech/airbroke/issues/1133)) ([7d946b3](https://github.com/icoretech/airbroke/commit/7d946b35e4009c074011fa663e512375a9a49c2d))
- **deps:** update nextjs monorepo to v15.3.0-canary.33 ([#1135](https://github.com/icoretech/airbroke/issues/1135)) ([43a0d52](https://github.com/icoretech/airbroke/commit/43a0d524b3634097ae04a16faf8d90cbb2d177cf))
- **deps:** update nextjs monorepo to v15.3.0-canary.38 ([#1138](https://github.com/icoretech/airbroke/issues/1138)) ([425c674](https://github.com/icoretech/airbroke/commit/425c674356a3c00b8283dbf0e8e46db0d91f67df))
- **deps:** update nextjs monorepo to v15.3.0-canary.39 ([#1143](https://github.com/icoretech/airbroke/issues/1143)) ([0eaaa64](https://github.com/icoretech/airbroke/commit/0eaaa641fff9448ba33486475143d3025a3073c1))
- **deps:** update nextjs monorepo to v15.3.0-canary.40 ([#1144](https://github.com/icoretech/airbroke/issues/1144)) ([e7cc4c5](https://github.com/icoretech/airbroke/commit/e7cc4c5a78b5179d4d2ee35167664a26512cc12a))
- **deps:** update nextjs monorepo to v15.3.0-canary.42 ([#1146](https://github.com/icoretech/airbroke/issues/1146)) ([6eea8a3](https://github.com/icoretech/airbroke/commit/6eea8a3afad0c8422b2193bf3920631bf20745c6))
- **deps:** update nextjs monorepo to v15.3.0-canary.43 ([#1149](https://github.com/icoretech/airbroke/issues/1149)) ([4cd2cc5](https://github.com/icoretech/airbroke/commit/4cd2cc5853420c3a0183f5e8da12e6f6c7a9d986))
- **deps:** update nextjs monorepo to v15.3.0-canary.45 ([#1151](https://github.com/icoretech/airbroke/issues/1151)) ([1e2fdc4](https://github.com/icoretech/airbroke/commit/1e2fdc4c8817c382ab5720d47973e7f99da32a89))
- **deps:** update nextjs monorepo to v15.4.0-canary.48 ([#1154](https://github.com/icoretech/airbroke/issues/1154)) ([cc6d6d6](https://github.com/icoretech/airbroke/commit/cc6d6d6be82983cac9ede7c1d66bc062e87e13d2))
- **deps:** update nextjs monorepo to v15.4.0-canary.50 ([#1203](https://github.com/icoretech/airbroke/issues/1203)) ([6bf2d90](https://github.com/icoretech/airbroke/commit/6bf2d903b49168333e6dc0aef943a01a7f367fcd))
- **deps:** update nextjs monorepo to v15.4.0-canary.51 ([#1204](https://github.com/icoretech/airbroke/issues/1204)) ([18460f3](https://github.com/icoretech/airbroke/commit/18460f3ceac6edbba24c241bee8d577dfbb0b3d7))
- **deps:** update nextjs monorepo to v15.4.0-canary.55 ([#1209](https://github.com/icoretech/airbroke/issues/1209)) ([1536470](https://github.com/icoretech/airbroke/commit/15364701a6c2fb5b3d5b05c801f3b6172107f89b))
- **deps:** update nextjs monorepo to v15.4.0-canary.57 ([#1214](https://github.com/icoretech/airbroke/issues/1214)) ([62ce0ce](https://github.com/icoretech/airbroke/commit/62ce0ceebd515510f85e85bf6afe3d4ca9a5915e))
- **deps:** update nextjs monorepo to v15.4.0-canary.59 ([#1220](https://github.com/icoretech/airbroke/issues/1220)) ([6b92dd8](https://github.com/icoretech/airbroke/commit/6b92dd86e841ad3b8533c7c325ac4ecbefe5b565))
- **deps:** update nextjs monorepo to v15.4.0-canary.60 ([#1223](https://github.com/icoretech/airbroke/issues/1223)) ([d0710f1](https://github.com/icoretech/airbroke/commit/d0710f1a187f1a7fd9b87c004ddfa17c365ac1b4))
- **deps:** update nextjs monorepo to v15.4.0-canary.61 ([#1224](https://github.com/icoretech/airbroke/issues/1224)) ([ceeb22b](https://github.com/icoretech/airbroke/commit/ceeb22b35cc40176858fc6afad96f5ad00eeab2d))
- **deps:** update prisma monorepo to v6.16.2 ([#1256](https://github.com/icoretech/airbroke/issues/1256)) ([3f5dd6d](https://github.com/icoretech/airbroke/commit/3f5dd6d609cade982837d53cedd53a6170153c1f))
- **deps:** update prisma monorepo to v6.16.3 ([#1276](https://github.com/icoretech/airbroke/issues/1276)) ([cbf5fa4](https://github.com/icoretech/airbroke/commit/cbf5fa41a7e8e205a0a020a02a293bcf47a2ea98))
- **deps:** update prisma monorepo to v6.17.1 ([#1280](https://github.com/icoretech/airbroke/issues/1280)) ([b89ff59](https://github.com/icoretech/airbroke/commit/b89ff59304b19e02c8138f7d65a5a45efba7403c))
- **deps:** update prisma monorepo to v6.6.0 ([#1150](https://github.com/icoretech/airbroke/issues/1150)) ([2ca454d](https://github.com/icoretech/airbroke/commit/2ca454dc6fd128a894cc72dbc538b0b6dcee50bf))
- **deps:** update react monorepo ([#1241](https://github.com/icoretech/airbroke/issues/1241)) ([e11810b](https://github.com/icoretech/airbroke/commit/e11810bf6032a507d5786a9c5a09b6f9ce8d61b2))
- disable heavy Link prefetch ([6abf90a](https://github.com/icoretech/airbroke/commit/6abf90a6e0297512a4cbfae098ff94fde0b19a93))
- make CustomTimeAgo hydration-safe ([45448d3](https://github.com/icoretech/airbroke/commit/45448d3818f4641c743704e18bbc8a264ca33852))
- prevent timeago hydration mismatch ([558a8af](https://github.com/icoretech/airbroke/commit/558a8af5f213d43bb6b71d75cf1c9dc74c2e52c4))

## [1.1.80](https://github.com/icoretech/airbroke/compare/v1.1.79...v1.1.80) (2025-03-30)

### Bug Fixes

- **deps:** update dependency @ai-sdk/openai to v1.3.2 ([#1109](https://github.com/icoretech/airbroke/issues/1109)) ([35a315f](https://github.com/icoretech/airbroke/commit/35a315fbd4db370f037263ec42874c746e32c4ef))
- **deps:** update dependency @ai-sdk/openai to v1.3.3 ([#1113](https://github.com/icoretech/airbroke/issues/1113)) ([2b9eb10](https://github.com/icoretech/airbroke/commit/2b9eb10372e42f4f9ffe5ca833897a7b16dd10b6))
- **deps:** update dependency @ai-sdk/openai to v1.3.4 ([#1117](https://github.com/icoretech/airbroke/issues/1117)) ([e60828b](https://github.com/icoretech/airbroke/commit/e60828b17f76c8a5d31b66749d89996c1c57a1fb))
- **deps:** update dependency ai to v4.2.2 ([#1106](https://github.com/icoretech/airbroke/issues/1106)) ([3f30500](https://github.com/icoretech/airbroke/commit/3f30500a56c30f83afcd3ba73a23ea485d9777a9))
- **deps:** update dependency ai to v4.2.5 ([#1111](https://github.com/icoretech/airbroke/issues/1111)) ([9171622](https://github.com/icoretech/airbroke/commit/91716220c939cdb03e0aad806682d3ef550919ea))
- **deps:** update dependency ai to v4.2.6 ([#1114](https://github.com/icoretech/airbroke/issues/1114)) ([0ecb4d6](https://github.com/icoretech/airbroke/commit/0ecb4d6280ea77f3bb7d27f23ea83a897e484b40))
- **deps:** update dependency ai to v4.2.8 ([#1118](https://github.com/icoretech/airbroke/issues/1118)) ([7d767c8](https://github.com/icoretech/airbroke/commit/7d767c8490f1affb0307d8e9ec285b6b25d55c01))
- **deps:** update nextjs monorepo to v15.3.0-canary.23 ([#1112](https://github.com/icoretech/airbroke/issues/1112)) ([b004248](https://github.com/icoretech/airbroke/commit/b00424881478c851ed7d9675f519580f3b9f6870))
- **deps:** update nextjs monorepo to v15.3.0-canary.24 ([#1115](https://github.com/icoretech/airbroke/issues/1115)) ([2ab9907](https://github.com/icoretech/airbroke/commit/2ab9907691fd0609bd00b7e576632f5b1968b320))
- **deps:** update nextjs monorepo to v15.3.0-canary.25 ([#1121](https://github.com/icoretech/airbroke/issues/1121)) ([682447a](https://github.com/icoretech/airbroke/commit/682447aa647f74a9a589716bdc8762f2254e1ba5))
- **deps:** update react monorepo to v19.1.0 ([#1120](https://github.com/icoretech/airbroke/issues/1120)) ([3d0046a](https://github.com/icoretech/airbroke/commit/3d0046a6f3d1108365ac9605a04408db9a66804e))

## [1.1.79](https://github.com/icoretech/airbroke/compare/v1.1.78...v1.1.79) (2025-03-25)

### Bug Fixes

- **deps:** update dependency @ai-sdk/openai to v1.3.1 ([#1107](https://github.com/icoretech/airbroke/issues/1107)) ([d3a2ac8](https://github.com/icoretech/airbroke/commit/d3a2ac8ca17bc442fc628df9aca98155bf40e13e))
- **deps:** update nextjs monorepo to v15.3.0-canary.20 ([#1101](https://github.com/icoretech/airbroke/issues/1101)) ([cf117c9](https://github.com/icoretech/airbroke/commit/cf117c997a9a05a06a7095e05a4c2d3c015d73a5))
- **deps:** update nextjs monorepo to v15.3.0-canary.21 ([#1108](https://github.com/icoretech/airbroke/issues/1108)) ([ffe2b79](https://github.com/icoretech/airbroke/commit/ffe2b799a4676fde93eadfa7bf700328645c9659))

## [1.1.78](https://github.com/icoretech/airbroke/compare/v1.1.77...v1.1.78) (2025-03-23)

### Bug Fixes

- **deps:** update dependency @ai-sdk/openai to v1.2.6 ([#1087](https://github.com/icoretech/airbroke/issues/1087)) ([04f12fa](https://github.com/icoretech/airbroke/commit/04f12facb9a529cea9df606d087a330686297329))
- **deps:** update dependency @ai-sdk/openai to v1.2.7 ([#1090](https://github.com/icoretech/airbroke/issues/1090)) ([97dec14](https://github.com/icoretech/airbroke/commit/97dec14091e62921959348436b1214eeff8e4c03))
- **deps:** update dependency @ai-sdk/openai to v1.3.0 ([#1095](https://github.com/icoretech/airbroke/issues/1095)) ([982eefb](https://github.com/icoretech/airbroke/commit/982eefb985ae96499de335d2a12efc452bc39851))
- **deps:** update dependency ai to v4.1.62 ([#1079](https://github.com/icoretech/airbroke/issues/1079)) ([6efe55a](https://github.com/icoretech/airbroke/commit/6efe55ae76eaee3246cda587c98007759c498c38))
- **deps:** update dependency ai to v4.1.63 ([#1088](https://github.com/icoretech/airbroke/issues/1088)) ([ec7e1aa](https://github.com/icoretech/airbroke/commit/ec7e1aaacd7ca1cee5788bb0abbfcad55b75f67b))
- **deps:** update dependency ai to v4.1.66 ([#1091](https://github.com/icoretech/airbroke/issues/1091)) ([e235d1f](https://github.com/icoretech/airbroke/commit/e235d1fa761501916871d7bf9a60523633cacbb4))
- **deps:** update dependency ai to v4.2.0 ([#1096](https://github.com/icoretech/airbroke/issues/1096)) ([55f85b6](https://github.com/icoretech/airbroke/commit/55f85b694069009375ebeed42731677468cfdb4c))
- **deps:** update dependency nanoid to v5.1.5 ([#1083](https://github.com/icoretech/airbroke/issues/1083)) ([18fa231](https://github.com/icoretech/airbroke/commit/18fa231d1429ec61605d8e5e032e52941ff30c46))
- **deps:** update nextjs monorepo to v15.3.0-canary.13 ([#1056](https://github.com/icoretech/airbroke/issues/1056)) ([f3f5bc5](https://github.com/icoretech/airbroke/commit/f3f5bc5fb764bd54aaa2c2a50ecb0190fb0aefad))
- **deps:** update nextjs monorepo to v15.3.0-canary.14 ([#1089](https://github.com/icoretech/airbroke/issues/1089)) ([3103831](https://github.com/icoretech/airbroke/commit/3103831c9f57863a314b81e37459ced37050d27d))
- **deps:** update nextjs monorepo to v15.3.0-canary.16 ([#1092](https://github.com/icoretech/airbroke/issues/1092)) ([c258752](https://github.com/icoretech/airbroke/commit/c258752aa37cfd45cdd48abc52efaad5531f527b))
- **deps:** update nextjs monorepo to v15.3.0-canary.17 ([#1094](https://github.com/icoretech/airbroke/issues/1094)) ([59501aa](https://github.com/icoretech/airbroke/commit/59501aa7eba29a87759380e29adf337e9c62ccb7))
- **deps:** update nextjs monorepo to v15.3.0-canary.18 ([#1099](https://github.com/icoretech/airbroke/issues/1099)) ([cbdfee6](https://github.com/icoretech/airbroke/commit/cbdfee6e6c343e816c51344e6781dcd4053c142b))
- **deps:** update nextjs monorepo to v15.3.0-canary.19 ([#1100](https://github.com/icoretech/airbroke/issues/1100)) ([39b2d96](https://github.com/icoretech/airbroke/commit/39b2d9601f7407d2987f5f4f49bec45baba957c9))

## [1.1.77](https://github.com/icoretech/airbroke/compare/v1.1.76...v1.1.77) (2025-03-18)

### Features

- **route.ts:** add compatibility option to OpenAI settings for stricter API usage ([e900e7c](https://github.com/icoretech/airbroke/commit/e900e7cc1e5c90b5ea5fdfa86f16fd0b920cf231))


### Bug Fixes

- **deps:** update dependency @ai-sdk/openai to v1.1.12 ([#1028](https://github.com/icoretech/airbroke/issues/1028)) ([1dfe514](https://github.com/icoretech/airbroke/commit/1dfe5145b7864d3b291974bd36c5568d1199f416))
- **deps:** update dependency @ai-sdk/openai to v1.1.13 ([#1036](https://github.com/icoretech/airbroke/issues/1036)) ([46526d3](https://github.com/icoretech/airbroke/commit/46526d3924a144f1e29b8f8e5735f87dc768ea0f))
- **deps:** update dependency @ai-sdk/openai to v1.1.14 ([#1052](https://github.com/icoretech/airbroke/issues/1052)) ([0301208](https://github.com/icoretech/airbroke/commit/030120855a428984ec6e9d131f3444f9b9fee955))
- **deps:** update dependency @ai-sdk/openai to v1.1.15 ([#1058](https://github.com/icoretech/airbroke/issues/1058)) ([7954258](https://github.com/icoretech/airbroke/commit/7954258ca55a18abce371b25d7c41e43b64da201))
- **deps:** update dependency @ai-sdk/openai to v1.2.0 ([#1067](https://github.com/icoretech/airbroke/issues/1067)) ([00a8623](https://github.com/icoretech/airbroke/commit/00a8623247467ab05a14e3ad430e171267d73c4c))
- **deps:** update dependency @ai-sdk/openai to v1.2.1 ([#1071](https://github.com/icoretech/airbroke/issues/1071)) ([05400c2](https://github.com/icoretech/airbroke/commit/05400c2c737f181211f9b9c45d0aa81cd1a1e4bd))
- **deps:** update dependency @ai-sdk/openai to v1.2.5 ([#1077](https://github.com/icoretech/airbroke/issues/1077)) ([7db32d7](https://github.com/icoretech/airbroke/commit/7db32d74beffb1f85e95c272546f9d7c6a2fad8f))
- **deps:** update dependency @airbrake/browser to v2.1.9 ([#1080](https://github.com/icoretech/airbroke/issues/1080)) ([6b836fa](https://github.com/icoretech/airbroke/commit/6b836faaa9b7231678d24a70b2a5c93f5c3fbd80))
- **deps:** update dependency @airbrake/node to v2.1.9 ([#1081](https://github.com/icoretech/airbroke/issues/1081)) ([c7c8717](https://github.com/icoretech/airbroke/commit/c7c8717b271889b7cbeee53fa2e9f7376b211b09))
- **deps:** update dependency ai to v4.1.44 ([#1037](https://github.com/icoretech/airbroke/issues/1037)) ([258bc6f](https://github.com/icoretech/airbroke/commit/258bc6fcc45e2a5ddad2a8c64002f7bee6d70aaf))
- **deps:** update dependency ai to v4.1.45 ([#1041](https://github.com/icoretech/airbroke/issues/1041)) ([d597bd8](https://github.com/icoretech/airbroke/commit/d597bd8450570a6913d31220c58bde787d29f2a1))
- **deps:** update dependency ai to v4.1.46 ([#1053](https://github.com/icoretech/airbroke/issues/1053)) ([fdb0b65](https://github.com/icoretech/airbroke/commit/fdb0b65ef28e17016c4f6473311ecd67410b69c7))
- **deps:** update dependency ai to v4.1.47 ([#1063](https://github.com/icoretech/airbroke/issues/1063)) ([c0d5dfe](https://github.com/icoretech/airbroke/commit/c0d5dfe6b5039e4aeb53c5833a472508e6d1b4fb))
- **deps:** update dependency ai to v4.1.50 ([#1066](https://github.com/icoretech/airbroke/issues/1066)) ([bab79ab](https://github.com/icoretech/airbroke/commit/bab79ab186ca64f853397abb70a11ce34f8e4d5a))
- **deps:** update dependency ai to v4.1.51 ([#1069](https://github.com/icoretech/airbroke/issues/1069)) ([f842b52](https://github.com/icoretech/airbroke/commit/f842b526a3faf3194d9215eaab8534325670d1ef))
- **deps:** update dependency ai to v4.1.53 ([#1070](https://github.com/icoretech/airbroke/issues/1070)) ([f5f9528](https://github.com/icoretech/airbroke/commit/f5f9528ebbb582e0e5ef514b780aa6170758e5f9))
- **deps:** update dependency ai to v4.1.54 ([#1072](https://github.com/icoretech/airbroke/issues/1072)) ([3e09840](https://github.com/icoretech/airbroke/commit/3e0984093bc80c606e931f1d48e07bbab19fbd71))
- **deps:** update dependency chart.js to v4.4.8 ([#1039](https://github.com/icoretech/airbroke/issues/1039)) ([e9f5eeb](https://github.com/icoretech/airbroke/commit/e9f5eebf6a695398f3762ac6f29be93f0dff0f14))
- **deps:** update dependency nanoid to v5.1.2 ([#1049](https://github.com/icoretech/airbroke/issues/1049)) ([41aa249](https://github.com/icoretech/airbroke/commit/41aa2496073e5dee6c3984cab5df8973a5aceaeb))
- **deps:** update dependency nanoid to v5.1.3 ([#1073](https://github.com/icoretech/airbroke/issues/1073)) ([4f9a3b5](https://github.com/icoretech/airbroke/commit/4f9a3b59d5c6f92e524c3be69683df17ab5ccc2d))
- **deps:** update dependency react-icons to v5.5.0 ([#1035](https://github.com/icoretech/airbroke/issues/1035)) ([13f59d2](https://github.com/icoretech/airbroke/commit/13f59d2a0247b672dc57a1d151c2e2c29bdf4372))
- **deps:** update nextjs monorepo to v15.2.0-canary.62 ([#1026](https://github.com/icoretech/airbroke/issues/1026)) ([dba64bc](https://github.com/icoretech/airbroke/commit/dba64bc9eb351ae2b85230b6941dce61166328a1))
- **deps:** update nextjs monorepo to v15.2.0-canary.63 ([#1030](https://github.com/icoretech/airbroke/issues/1030)) ([fb46741](https://github.com/icoretech/airbroke/commit/fb46741e58a6d94cdde5f17d95a8755695dbcf34))
- **deps:** update nextjs monorepo to v15.2.0-canary.64 ([#1032](https://github.com/icoretech/airbroke/issues/1032)) ([6298cf8](https://github.com/icoretech/airbroke/commit/6298cf82e10fe9fa1c2592486cfdf504299a92f5))
- **deps:** update nextjs monorepo to v15.2.0-canary.65 ([#1034](https://github.com/icoretech/airbroke/issues/1034)) ([2a1e908](https://github.com/icoretech/airbroke/commit/2a1e9085de13701eb7d2c9f0c480699bcb6d8257))
- **deps:** update nextjs monorepo to v15.2.0-canary.66 ([#1040](https://github.com/icoretech/airbroke/issues/1040)) ([ee400a5](https://github.com/icoretech/airbroke/commit/ee400a5b99ef5f5f6465493e23cdcb878ca33167))
- **deps:** update nextjs monorepo to v15.2.0-canary.67 ([#1043](https://github.com/icoretech/airbroke/issues/1043)) ([a40214a](https://github.com/icoretech/airbroke/commit/a40214a51d681fa1f924b892005a63424b09c4cf))
- **deps:** update nextjs monorepo to v15.2.0-canary.69 ([#1045](https://github.com/icoretech/airbroke/issues/1045)) ([7aa0be9](https://github.com/icoretech/airbroke/commit/7aa0be99bf726a925a3469251477f705f30a6d93))
- **deps:** update nextjs monorepo to v15.2.0-canary.70 ([#1050](https://github.com/icoretech/airbroke/issues/1050)) ([75da00a](https://github.com/icoretech/airbroke/commit/75da00a416edb6ed0d3b06a21b6d42fce66a907b))
- **deps:** update nextjs monorepo to v15.2.0-canary.71 ([#1051](https://github.com/icoretech/airbroke/issues/1051)) ([2252510](https://github.com/icoretech/airbroke/commit/2252510d954f9a6906a53d8dbc469532f903fa82))
- **deps:** update nextjs monorepo to v15.2.0-canary.74 ([#1054](https://github.com/icoretech/airbroke/issues/1054)) ([cb1dd37](https://github.com/icoretech/airbroke/commit/cb1dd37f420d9a0d42c1a356daa40540535792ad))
- **deps:** update nextjs monorepo to v15.2.0-canary.76 ([#1055](https://github.com/icoretech/airbroke/issues/1055)) ([85613bd](https://github.com/icoretech/airbroke/commit/85613bd69612fcfa971d6f046f75e39739a17960))
- **deps:** update prisma monorepo to v6.4.0 ([#1033](https://github.com/icoretech/airbroke/issues/1033)) ([8971278](https://github.com/icoretech/airbroke/commit/89712781e0580fa5f99a8e54e7705e3de36730eb))
- **deps:** update prisma monorepo to v6.4.1 ([#1042](https://github.com/icoretech/airbroke/issues/1042)) ([3f20e8d](https://github.com/icoretech/airbroke/commit/3f20e8da2beeca877c4e10c443fa09ff6b50316a))
- **deps:** update prisma monorepo to v6.5.0 ([#1078](https://github.com/icoretech/airbroke/issues/1078)) ([c02a3aa](https://github.com/icoretech/airbroke/commit/c02a3aa3d8e0190fe225e02c0990310ba3cb6e53))

## [1.1.76](https://github.com/icoretech/airbroke/compare/v1.1.75...v1.1.76) (2025-02-15)

### Bug Fixes

- **deps:** update dependency @microlink/react-json-view to v1.26.1 ([#1025](https://github.com/icoretech/airbroke/issues/1025)) ([7569565](https://github.com/icoretech/airbroke/commit/7569565d71d140602fee86bf54490574f3e70716))
- **deps:** update dependency ai to v4.1.41 ([#1021](https://github.com/icoretech/airbroke/issues/1021)) ([e30fbdc](https://github.com/icoretech/airbroke/commit/e30fbdc1fdd68afd6278ea5775df0e65784a46ff))
- **deps:** update dependency nanoid to v5.1.0 ([#1023](https://github.com/icoretech/airbroke/issues/1023)) ([f14f2ef](https://github.com/icoretech/airbroke/commit/f14f2ef6e48d3a3cafa6c76d71c885605a3f6f25))
- **deps:** update nextjs monorepo to v15.2.0-canary.61 ([#1022](https://github.com/icoretech/airbroke/issues/1022)) ([3dec354](https://github.com/icoretech/airbroke/commit/3dec354fa3cd8ccff7a21bd47d0d5614866fc6db))

## [1.1.75](https://github.com/icoretech/airbroke/compare/v1.1.74...v1.1.75) (2025-02-14)

### Bug Fixes

- **deps:** update dependency @ai-sdk/openai to v1.1.10 ([#1013](https://github.com/icoretech/airbroke/issues/1013)) ([09cb159](https://github.com/icoretech/airbroke/commit/09cb159d67424e135148393dd5996cf818256d8a))
- **deps:** update dependency @ai-sdk/openai to v1.1.11 ([#1018](https://github.com/icoretech/airbroke/issues/1018)) ([ff04a37](https://github.com/icoretech/airbroke/commit/ff04a372cce8438164697622cf5ed31eee3f909d))
- **deps:** update dependency @ai-sdk/openai to v1.1.9 ([#974](https://github.com/icoretech/airbroke/issues/974)) ([daebbf1](https://github.com/icoretech/airbroke/commit/daebbf1bfd9aabf2f09408d81015affe743fac51))
- **deps:** update dependency @microlink/react-json-view to v1.25.0 ([#1010](https://github.com/icoretech/airbroke/issues/1010)) ([b2a91ef](https://github.com/icoretech/airbroke/commit/b2a91efee0ff48a2fd858f8e5c8399ca630a704f))
- **deps:** update dependency @microlink/react-json-view to v1.26.0 ([#1016](https://github.com/icoretech/airbroke/issues/1016)) ([261c7e5](https://github.com/icoretech/airbroke/commit/261c7e5a76204a50e3b7b513aebe867b579fce1a))
- **deps:** update dependency ai to v4.1.13 ([#981](https://github.com/icoretech/airbroke/issues/981)) ([1933ab5](https://github.com/icoretech/airbroke/commit/1933ab556286c7d502bb1fcf006f223807d76ffe))
- **deps:** update dependency ai to v4.1.16 ([#984](https://github.com/icoretech/airbroke/issues/984)) ([0007c99](https://github.com/icoretech/airbroke/commit/0007c99fd2fcc10160ab8042eb52dccaa7f6c12f))
- **deps:** update dependency ai to v4.1.17 ([#985](https://github.com/icoretech/airbroke/issues/985)) ([b8974a2](https://github.com/icoretech/airbroke/commit/b8974a2b1de55cbb38cced5ae44d45fcdaa0bf0e))
- **deps:** update dependency ai to v4.1.18 ([#990](https://github.com/icoretech/airbroke/issues/990)) ([e4387f0](https://github.com/icoretech/airbroke/commit/e4387f06b8019ac4d2e4e43ba0fdac5b69e1554e))
- **deps:** update dependency ai to v4.1.21 ([#992](https://github.com/icoretech/airbroke/issues/992)) ([7714dfa](https://github.com/icoretech/airbroke/commit/7714dfa442ba154d5ef4981594d7dbaace970868))
- **deps:** update dependency ai to v4.1.24 ([#994](https://github.com/icoretech/airbroke/issues/994)) ([0fc50bd](https://github.com/icoretech/airbroke/commit/0fc50bd0f3fff9bfb35bf6abe7017bd8f347cdcf))
- **deps:** update dependency ai to v4.1.25 ([#997](https://github.com/icoretech/airbroke/issues/997)) ([c76f5b8](https://github.com/icoretech/airbroke/commit/c76f5b8810c614157bd32748b780907572282bb6))
- **deps:** update dependency ai to v4.1.26 ([#1000](https://github.com/icoretech/airbroke/issues/1000)) ([fad5572](https://github.com/icoretech/airbroke/commit/fad5572b5c22831ac343f332c36aa2426c7126b6))
- **deps:** update dependency ai to v4.1.28 ([#1002](https://github.com/icoretech/airbroke/issues/1002)) ([42e3a0f](https://github.com/icoretech/airbroke/commit/42e3a0fc320e74eb2cdd9c312c1d7c10179dc921))
- **deps:** update dependency ai to v4.1.34 ([#1005](https://github.com/icoretech/airbroke/issues/1005)) ([2948f65](https://github.com/icoretech/airbroke/commit/2948f65ac8845dc756a83c5882ade1625c96520c))
- **deps:** update dependency ai to v4.1.39 ([#1012](https://github.com/icoretech/airbroke/issues/1012)) ([e00430f](https://github.com/icoretech/airbroke/commit/e00430fdf14665ff6fe063fccc086997a442a54a))
- **deps:** update dependency zod to v3.24.2 ([#1008](https://github.com/icoretech/airbroke/issues/1008)) ([7645f70](https://github.com/icoretech/airbroke/commit/7645f70da91cc08982800aff9d0d0da723da0189))
- **deps:** update nextjs monorepo to v15.2.0-canary.33 ([#980](https://github.com/icoretech/airbroke/issues/980)) ([5420e12](https://github.com/icoretech/airbroke/commit/5420e126f776d5851effede2ee1e09ee18104517))
- **deps:** update nextjs monorepo to v15.2.0-canary.39 ([#987](https://github.com/icoretech/airbroke/issues/987)) ([656d96b](https://github.com/icoretech/airbroke/commit/656d96b0d92c7f2c89bcf7b8d393b26e5d0fd95f))
- **deps:** update nextjs monorepo to v15.2.0-canary.40 ([#991](https://github.com/icoretech/airbroke/issues/991)) ([79f3193](https://github.com/icoretech/airbroke/commit/79f3193356cc239f342d30c6fe698962c0fb66a2))
- **deps:** update nextjs monorepo to v15.2.0-canary.41 ([#993](https://github.com/icoretech/airbroke/issues/993)) ([f268fb1](https://github.com/icoretech/airbroke/commit/f268fb114c0b6d92490e7b54246a81aad34aefd1))
- **deps:** update nextjs monorepo to v15.2.0-canary.44 ([#995](https://github.com/icoretech/airbroke/issues/995)) ([03bec01](https://github.com/icoretech/airbroke/commit/03bec01f7d56f45adc4289f7ed409a8d95735c6d))
- **deps:** update nextjs monorepo to v15.2.0-canary.45 ([#996](https://github.com/icoretech/airbroke/issues/996)) ([22d2eef](https://github.com/icoretech/airbroke/commit/22d2eefa9fec1e95ef73b8b46c70db2729bb19e7))
- **deps:** update nextjs monorepo to v15.2.0-canary.46 ([#999](https://github.com/icoretech/airbroke/issues/999)) ([59e8160](https://github.com/icoretech/airbroke/commit/59e81602d090bab7a2a442ae18b218825cd3d077))
- **deps:** update nextjs monorepo to v15.2.0-canary.47 ([#1001](https://github.com/icoretech/airbroke/issues/1001)) ([1156506](https://github.com/icoretech/airbroke/commit/1156506f135be49612b1ead876cad2f16182d408))
- **deps:** update nextjs monorepo to v15.2.0-canary.53 ([#1006](https://github.com/icoretech/airbroke/issues/1006)) ([4dff7b3](https://github.com/icoretech/airbroke/commit/4dff7b3daa13cd55ead6cd3843eeaa0afb573b7f))
- **deps:** update nextjs monorepo to v15.2.0-canary.55 ([#1011](https://github.com/icoretech/airbroke/issues/1011)) ([978b2e6](https://github.com/icoretech/airbroke/commit/978b2e69cca3ebb90820b292eba735f34afb07fb))
- **deps:** update nextjs monorepo to v15.2.0-canary.56 ([#1014](https://github.com/icoretech/airbroke/issues/1014)) ([05cdfd3](https://github.com/icoretech/airbroke/commit/05cdfd38c37ccad01553d76a43d4a0f32ba280d4))
- **deps:** update nextjs monorepo to v15.2.0-canary.60 ([#1020](https://github.com/icoretech/airbroke/issues/1020)) ([e3d832b](https://github.com/icoretech/airbroke/commit/e3d832b8d00798f28cfe2f71f315405dcd7fa193))
- **deps:** update prisma monorepo to v6.3.1 ([#989](https://github.com/icoretech/airbroke/issues/989)) ([c21b0a8](https://github.com/icoretech/airbroke/commit/c21b0a8e23fc3e44d49fa981580fa477a76a5f21))

## [1.1.74](https://github.com/icoretech/airbroke/compare/v1.1.73...v1.1.74) (2025-01-29)

### Bug Fixes

- **deps:** update dependency @ai-sdk/openai to v1.0.20 ([#948](https://github.com/icoretech/airbroke/issues/948)) ([9d19be2](https://github.com/icoretech/airbroke/commit/9d19be282aef234c2c0db2aae2b99420777828be))
- **deps:** update dependency @ai-sdk/openai to v1.1.0 ([#960](https://github.com/icoretech/airbroke/issues/960)) ([908e438](https://github.com/icoretech/airbroke/commit/908e43895f0a3eab41bd60e58e52bd73a4265058))
- **deps:** update dependency @ai-sdk/openai to v1.1.2 ([#965](https://github.com/icoretech/airbroke/issues/965)) ([d785217](https://github.com/icoretech/airbroke/commit/d7852176ba61f463eb4f3b105b5aeb08bf51efef))
- **deps:** update dependency ai to v4.0.34 ([#943](https://github.com/icoretech/airbroke/issues/943)) ([61f255f](https://github.com/icoretech/airbroke/commit/61f255fab2f7236c9fd1b39e28ed0a5719d4b6de))
- **deps:** update dependency ai to v4.0.39 ([#949](https://github.com/icoretech/airbroke/issues/949)) ([1c02570](https://github.com/icoretech/airbroke/commit/1c0257030fbb659414e6d459c5eb0ff11730fa32))
- **deps:** update dependency ai to v4.0.40 ([#958](https://github.com/icoretech/airbroke/issues/958)) ([e1cc297](https://github.com/icoretech/airbroke/commit/e1cc2973441a0c9dd8315b17d01071382ce4a73f))
- **deps:** update dependency ai to v4.1.0 ([#961](https://github.com/icoretech/airbroke/issues/961)) ([2508629](https://github.com/icoretech/airbroke/commit/25086297a5feb81d515175d5cc2ae257bead95cb))
- **deps:** update dependency ai to v4.1.10 ([#975](https://github.com/icoretech/airbroke/issues/975)) ([5adb709](https://github.com/icoretech/airbroke/commit/5adb7096c87b42aac8544557f92ccee0fa3950c9))
- **deps:** update dependency ai to v4.1.5 ([#966](https://github.com/icoretech/airbroke/issues/966)) ([df6b0be](https://github.com/icoretech/airbroke/commit/df6b0bebbdce30b5602f4d1084342c69b9e612b9))
- **deps:** update nextjs monorepo to v15.2.0-canary.12 ([#950](https://github.com/icoretech/airbroke/issues/950)) ([1a077d3](https://github.com/icoretech/airbroke/commit/1a077d3a7c78a8a4bd31ab7430be2ab32b5594d9))
- **deps:** update nextjs monorepo to v15.2.0-canary.13 ([#957](https://github.com/icoretech/airbroke/issues/957)) ([63f833c](https://github.com/icoretech/airbroke/commit/63f833cbe1f5fdf1742ac5f0143884eccd44627d))
- **deps:** update nextjs monorepo to v15.2.0-canary.14 ([#959](https://github.com/icoretech/airbroke/issues/959)) ([46ecaf3](https://github.com/icoretech/airbroke/commit/46ecaf329946b8edb200939856dd77520a172019))
- **deps:** update nextjs monorepo to v15.2.0-canary.16 ([#962](https://github.com/icoretech/airbroke/issues/962)) ([9cd3f65](https://github.com/icoretech/airbroke/commit/9cd3f65d5ba505bc6add6a320738ff5a2b967ad3))
- **deps:** update nextjs monorepo to v15.2.0-canary.18 ([#963](https://github.com/icoretech/airbroke/issues/963)) ([d5be47f](https://github.com/icoretech/airbroke/commit/d5be47fef548ecb159c0ff50a0bf80e6821d0345))
- **deps:** update nextjs monorepo to v15.2.0-canary.24 ([#964](https://github.com/icoretech/airbroke/issues/964)) ([b3d0bd2](https://github.com/icoretech/airbroke/commit/b3d0bd2788cbd0d3ca2571deec7f13c9ab624ba0))
- **deps:** update nextjs monorepo to v15.2.0-canary.25 ([#971](https://github.com/icoretech/airbroke/issues/971)) ([cede1c7](https://github.com/icoretech/airbroke/commit/cede1c7bc6598b4daef12444edaba21590ddb0c8))
- **deps:** update nextjs monorepo to v15.2.0-canary.26 ([#973](https://github.com/icoretech/airbroke/issues/973)) ([5fc56e5](https://github.com/icoretech/airbroke/commit/5fc56e5e2fab31c6002bc02e57ea531b11ae81f4))
- **deps:** update nextjs monorepo to v15.2.0-canary.27 ([#976](https://github.com/icoretech/airbroke/issues/976)) ([152f9ac](https://github.com/icoretech/airbroke/commit/152f9aca17c48038b53657f76bce81c45a912a33))
- **deps:** update nextjs monorepo to v15.2.0-canary.28 ([#977](https://github.com/icoretech/airbroke/issues/977)) ([0088fb5](https://github.com/icoretech/airbroke/commit/0088fb538b3301717d2102b9f8be7e37774a1345))
- **deps:** update prisma monorepo to v6.3.0 ([#979](https://github.com/icoretech/airbroke/issues/979)) ([8d7ca63](https://github.com/icoretech/airbroke/commit/8d7ca63812b65f248801bba8b0e3dbfae828dcc6))

## [1.1.73](https://github.com/icoretech/airbroke/compare/v1.1.72...v1.1.73) (2025-01-13)

### Features

- **configTemplates.ts, integrationsData.ts:** add Node.js client template for Airbrake integration ([7e6b4d7](https://github.com/icoretech/airbroke/commit/7e6b4d7616c1dcdc730123c9291349a15641350c))

## [1.1.72](https://github.com/icoretech/airbroke/compare/v1.1.71...v1.1.72) (2025-01-13)

### Bug Fixes

- **seed.ts:** add message hashing for occurrences to ensure hashed unique identifiers ([c5b14e4](https://github.com/icoretech/airbroke/commit/c5b14e462517588740fa62be887050de1af7f5c9))

## [1.1.71](https://github.com/icoretech/airbroke/compare/v1.1.70...v1.1.71) (2025-01-13)

### Features

- **ConfirmationDialog.tsx:** add refresh function from useRouter to update UI after delete action ([d96609b](https://github.com/icoretech/airbroke/commit/d96609b8e832711ef1b4f6c58e68e524ae92907c))
- **render.yaml:** add AIRBROKE_CORS_ORIGINS environment variable to configure CORS origins ([3f87524](https://github.com/icoretech/airbroke/commit/3f8752495805d504c8240c37967090f4c4e8e60b))


### Bug Fixes

- **deps:** update nextjs monorepo to v15.2.0-canary.6 ([#937](https://github.com/icoretech/airbroke/issues/937)) ([15d22e3](https://github.com/icoretech/airbroke/commit/15d22e3878e0ecb88dc5a2bb1c058be211e2ff04))
- **processError:** Use MD5 hash of error messages to uniquely identify occurrences, closes https://github.com/icoretech/airbroke/issues/6 ([296a121](https://github.com/icoretech/airbroke/commit/296a12173573ba2878afeb2f124ed7b58daf6148))

## [1.1.70](https://github.com/icoretech/airbroke/compare/v1.1.69...v1.1.70) (2025-01-12)

### Features

- **env:** add NEXT_SERVER_ACTIONS_ENCRYPTION_KEY to .env.dist for consistent encryption across servers ([a81061a](https://github.com/icoretech/airbroke/commit/a81061a92777c3c41255b64c69da5d4a69712ee3))
- **page.tsx:** add link to project name for easier navigation to project page ([3ecf79f](https://github.com/icoretech/airbroke/commit/3ecf79f0965ca6a032a8c25dd0cf3ce8ab6c2284))
- **signin:** add session check and redirect to projects if authenticated ([59aa1d7](https://github.com/icoretech/airbroke/commit/59aa1d77d38f35ad42a09437f68551cbe53926f4))


### Bug Fixes

- **SessionButtons.tsx:** update signOut import to use next-auth/react for consistency with authentication library usage ([c42b886](https://github.com/icoretech/airbroke/commit/c42b886c4197a05bac84fd2a3c0fb99aef7dc027))

## [1.1.69](https://github.com/icoretech/airbroke/compare/v1.1.68...v1.1.69) (2025-01-02)

### Bug Fixes

- **deps:** update dependency @ai-sdk/openai to v1.0.12 ([#918](https://github.com/icoretech/airbroke/issues/918)) ([6e99417](https://github.com/icoretech/airbroke/commit/6e994174278e0a3de5bfeac7db1fd2e6cfcd1432))
- **deps:** update dependency ai to v4.0.23 ([#919](https://github.com/icoretech/airbroke/issues/919)) ([ab4aa5a](https://github.com/icoretech/airbroke/commit/ab4aa5a135d888060942ebe37e732d8b1052376b))
- **deps:** update dependency react-chartjs-2 to v5.3.0 ([#917](https://github.com/icoretech/airbroke/issues/917)) ([51c5474](https://github.com/icoretech/airbroke/commit/51c5474522f6408501301554ed997e7d850d6620))
- **deps:** update dependency zod-form-data to v2.0.5 ([#907](https://github.com/icoretech/airbroke/issues/907)) ([43d2be7](https://github.com/icoretech/airbroke/commit/43d2be7e5a113a38ffe2d45dfae83a010d63917e))

## [1.1.68](https://github.com/icoretech/airbroke/compare/v1.1.67...v1.1.68) (2024-12-23)

### Bug Fixes

- **deps:** update @next/bundle-analyzer and eslint-config-next to latest versions for improved performance and bug fixes ([1f0d85d](https://github.com/icoretech/airbroke/commit/1f0d85d5a383a4edf1af97a74f1725dadc95f597))

## [1.1.67](https://github.com/icoretech/airbroke/compare/v1.1.66...v1.1.67) (2024-12-22)

### Bug Fixes

- **deps:** update dependency @ai-sdk/openai to v1.0.10 ([#878](https://github.com/icoretech/airbroke/issues/878)) ([d89c3f8](https://github.com/icoretech/airbroke/commit/d89c3f8e285f9d1e99bc2986b65524747a2149f6))
- **deps:** update dependency @ai-sdk/openai to v1.0.11 ([#910](https://github.com/icoretech/airbroke/issues/910)) ([8042297](https://github.com/icoretech/airbroke/commit/8042297f9c9fbcfc5387437b30659ffdc678fa2a))
- **deps:** update dependency ai to v4.0.20 ([#879](https://github.com/icoretech/airbroke/issues/879)) ([45ed5eb](https://github.com/icoretech/airbroke/commit/45ed5eb078d801c0e373724870662f5dfc9bf0af))
- **deps:** update dependency ai to v4.0.21 ([#909](https://github.com/icoretech/airbroke/issues/909)) ([f59e06b](https://github.com/icoretech/airbroke/commit/f59e06b3d311f30696e51d5f6c0f4df9b5619ecd))
- **deps:** update dependency ai to v4.0.22 ([#911](https://github.com/icoretech/airbroke/issues/911)) ([cd79aab](https://github.com/icoretech/airbroke/commit/cd79aab3acb4ce217eadf1dbc840b2571b02cfea))
- **deps:** update dependency chart.js to v4.4.7 ([#895](https://github.com/icoretech/airbroke/issues/895)) ([ec0a890](https://github.com/icoretech/airbroke/commit/ec0a890a25396f9ca47d926104ebaf0bd31c186d))
- **deps:** update dependency nanoid to v5.0.9 ([#892](https://github.com/icoretech/airbroke/issues/892)) ([54c55c6](https://github.com/icoretech/airbroke/commit/54c55c60b7c7577b9fbf649d7f8f1f78ecc83ae2))
- **deps:** update dependency postcss to v8.4.48 ([#874](https://github.com/icoretech/airbroke/issues/874)) ([b26a9f1](https://github.com/icoretech/airbroke/commit/b26a9f1407c06a039abfa226e61ae098fc0ace0b))
- **deps:** update dependency postcss to v8.4.49 ([#875](https://github.com/icoretech/airbroke/issues/875)) ([4dd9e44](https://github.com/icoretech/airbroke/commit/4dd9e44c535ce7ffe3324294b212bc7755b50790))
- **deps:** update dependency superjson to v2.2.2 ([#899](https://github.com/icoretech/airbroke/issues/899)) ([7a00ff7](https://github.com/icoretech/airbroke/commit/7a00ff7bcc946b5823ab087e48459aee42988df5))
- **deps:** update dependency tailwindcss to v3.4.15 ([#877](https://github.com/icoretech/airbroke/issues/877)) ([35d215d](https://github.com/icoretech/airbroke/commit/35d215d6d4fdd6020bbe4b9e9e8ee90b609920fa))
- **deps:** update dependency tailwindcss to v3.4.16 ([#896](https://github.com/icoretech/airbroke/issues/896)) ([045981c](https://github.com/icoretech/airbroke/commit/045981cc465b8205ed8ec12024a95fbc5e7989de))
- **deps:** update dependency tailwindcss to v3.4.17 ([#905](https://github.com/icoretech/airbroke/issues/905)) ([b3fa02a](https://github.com/icoretech/airbroke/commit/b3fa02a794416f6d88f64b75a11b32a9e01942ba))
- **deps:** update dependency typescript to v5.7.2 ([#884](https://github.com/icoretech/airbroke/issues/884)) ([30e892c](https://github.com/icoretech/airbroke/commit/30e892cc93a0258f681cf5e220556da600863dd7))
- **deps:** update dependency zod to v3.24.1 ([#902](https://github.com/icoretech/airbroke/issues/902)) ([a52ee62](https://github.com/icoretech/airbroke/commit/a52ee62ad3e72b6fab90312471d09d68848b29a5))
- **deps:** update prisma monorepo to v5.22.0 ([20a612c](https://github.com/icoretech/airbroke/commit/20a612c0e864ab560c08b1429c0d8cd3e6d8160d))
- **deps:** update prisma monorepo to v6.1.0 ([#906](https://github.com/icoretech/airbroke/issues/906)) ([211d717](https://github.com/icoretech/airbroke/commit/211d71762ef0e47f5dbbac246b07dd3919d9f484))

## [1.1.66](https://github.com/icoretech/airbroke/compare/v1.1.65...v1.1.66) (2024-11-05)

### Bug Fixes

- **deps:** update dependency @ai-sdk/openai to ^0.0.67 ([c1d3554](https://github.com/icoretech/airbroke/commit/c1d3554b392263a98025336c8e6afa7529583d41))
- **deps:** update dependency @ai-sdk/openai to ^0.0.68 ([ae2cfcb](https://github.com/icoretech/airbroke/commit/ae2cfcb7cf604865dda7f295d4f280a024cb82bb))
- **deps:** update dependency @ai-sdk/openai to ^0.0.70 ([aecd2b6](https://github.com/icoretech/airbroke/commit/aecd2b61f900751f4445987a4fe0bc20507e4ac5))
- **deps:** update dependency @ai-sdk/openai to ^0.0.71 ([8ef175f](https://github.com/icoretech/airbroke/commit/8ef175f8ae9632edd3bb9ff242480a8d92c5c0c1))
- **deps:** update dependency @ai-sdk/openai to ^0.0.72 ([19f26f7](https://github.com/icoretech/airbroke/commit/19f26f7d79cbbfc53f912d4d172dc984f83c9956))
- **deps:** update dependency @headlessui/react to v2.1.10 ([98d2d36](https://github.com/icoretech/airbroke/commit/98d2d36464e0cf27a04785d75bcd42de098179fd))
- **deps:** update dependency @headlessui/react to v2.2.0 ([036d3f9](https://github.com/icoretech/airbroke/commit/036d3f97c93a48e19b93bb83e11962b14cfa1389))
- **deps:** update dependency ai to v3.4.10 ([d33cf69](https://github.com/icoretech/airbroke/commit/d33cf691ed6834a26c3b3623414251ed6c90ed7f))
- **deps:** update dependency ai to v3.4.11 ([ee776ef](https://github.com/icoretech/airbroke/commit/ee776efd5af1974133f307c519bf2df0cd214161))
- **deps:** update dependency ai to v3.4.12 ([8bccb82](https://github.com/icoretech/airbroke/commit/8bccb8206201a7ce24fd9d5ca3deff5a4a37c375))
- **deps:** update dependency ai to v3.4.13 ([d03cb92](https://github.com/icoretech/airbroke/commit/d03cb922bf38642d3d1ec5de460292abf952873c))
- **deps:** update dependency ai to v3.4.16 ([18f53d4](https://github.com/icoretech/airbroke/commit/18f53d44be926beb403285d7fec38314b2496797))
- **deps:** update dependency ai to v3.4.17 ([7fbe69b](https://github.com/icoretech/airbroke/commit/7fbe69beb9fb6033add42d499da754aaa9e01744))
- **deps:** update dependency ai to v3.4.20 ([4f9ef55](https://github.com/icoretech/airbroke/commit/4f9ef5577443504231bcb78b0b15433fbfc2e37e))
- **deps:** update dependency ai to v3.4.21 ([be0de66](https://github.com/icoretech/airbroke/commit/be0de66dacaa1820940fc78ed4ac6659ffe950b8))
- **deps:** update dependency ai to v3.4.22 ([0a5d69d](https://github.com/icoretech/airbroke/commit/0a5d69d80487a7c883aa4ffc581450e3de237a1b))
- **deps:** update dependency ai to v3.4.23 ([4517e97](https://github.com/icoretech/airbroke/commit/4517e970bfddcfda704e340835dbba4472b0c081))
- **deps:** update dependency ai to v3.4.27 ([3223617](https://github.com/icoretech/airbroke/commit/32236178221016423b7ac271b203d28d067f936a))
- **deps:** update dependency ai to v3.4.29 ([11bb577](https://github.com/icoretech/airbroke/commit/11bb57779fad9aadb8a8ce4f401854c453414379))
- **deps:** update dependency ai to v3.4.30 ([e1e05b7](https://github.com/icoretech/airbroke/commit/e1e05b7783200044d9fbaba920dff9b087bfa895))
- **deps:** update dependency ai to v3.4.31 ([c67f420](https://github.com/icoretech/airbroke/commit/c67f420091931504bdbceb983a481bc2ebff6b16))
- **deps:** update dependency ai to v3.4.32 ([fc17f1f](https://github.com/icoretech/airbroke/commit/fc17f1f2448ea13479fd0b15ffee9f5c05a959b8))
- **deps:** update dependency ai to v3.4.33 ([bb731d8](https://github.com/icoretech/airbroke/commit/bb731d892697d1c3326e6ccde831d6e5dd5c892b))
- **deps:** update dependency chart.js to v4.4.5 ([55d1294](https://github.com/icoretech/airbroke/commit/55d129423280ff37529c302967da8bf100338418))
- **deps:** update dependency chart.js to v4.4.6 ([d9e9a86](https://github.com/icoretech/airbroke/commit/d9e9a865737f465e568e14f43a3e325062ace961))
- **deps:** update dependency nanoid to v5.0.8 ([f739b2d](https://github.com/icoretech/airbroke/commit/f739b2dd1942091c7c8e2a5c5317cecc80441a87))
- **deps:** update dependency tailwindcss to v3.4.14 ([1b1a365](https://github.com/icoretech/airbroke/commit/1b1a365665ab9ac6b372c5c70fd2d36b22c2cfac))
- **deps:** update dependency typescript to v5.6.3 ([320f4db](https://github.com/icoretech/airbroke/commit/320f4db652891069287a033bc7054debfe88636e))
- **deps:** update prisma monorepo to v5.21.0 ([f649ac4](https://github.com/icoretech/airbroke/commit/f649ac402e83a625329222c033868aa51404b451))
- **deps:** update prisma monorepo to v5.21.1 ([5ff842e](https://github.com/icoretech/airbroke/commit/5ff842ef023231bc75eb93a93dc11b99d06970a8))

## [1.1.65](https://github.com/icoretech/airbroke/compare/v1.1.64...v1.1.65) (2024-10-04)

### Bug Fixes

- **deps:** update dependency @ai-sdk/openai to ^0.0.63 ([eb8d392](https://github.com/icoretech/airbroke/commit/eb8d392097e7e9e8202bb17d727f306527560f4b))
- **deps:** update dependency @ai-sdk/openai to ^0.0.64 ([c2688e2](https://github.com/icoretech/airbroke/commit/c2688e2ef3ef5c4f5f31a316f5d6628640e28667))
- **deps:** update dependency @ai-sdk/openai to ^0.0.65 ([61d4984](https://github.com/icoretech/airbroke/commit/61d4984e5ad5b2fefbe81f569b22c0a4d91d8d3d))
- **deps:** update dependency @ai-sdk/openai to ^0.0.66 ([78a849b](https://github.com/icoretech/airbroke/commit/78a849b73fca2d91b69c7e99088227d618dc1bdc))
- **deps:** update dependency @headlessui/react to v2.1.9 ([4e319ac](https://github.com/icoretech/airbroke/commit/4e319accc7db972000e785aa0d16c9fed6df30d0))
- **deps:** update dependency ai to v3.4.7 ([b8467fd](https://github.com/icoretech/airbroke/commit/b8467fddfd0afc12e682980e5325604875774943))
- **deps:** update dependency ai to v3.4.8 ([20c0103](https://github.com/icoretech/airbroke/commit/20c010369a5f7c9712570b7368aa6a146a5e9f77))
- **deps:** update dependency ai to v3.4.9 ([d8e9f8c](https://github.com/icoretech/airbroke/commit/d8e9f8cdbde779c9a8cf28646424cf37f6d022eb))

## [1.1.64](https://github.com/icoretech/airbroke/compare/v1.1.63...v1.1.64) (2024-09-26)

### Bug Fixes

- **deps:** update dependency @ai-sdk/openai to ^0.0.61 ([dd9b127](https://github.com/icoretech/airbroke/commit/dd9b1276cf8252d8b2b29d81ec4013c0e3cbabbb))
- **deps:** update dependency @ai-sdk/openai to ^0.0.62 ([35df5ea](https://github.com/icoretech/airbroke/commit/35df5ea4c7265e5e5c3c34ea6318e6ef56a4694b))
- **deps:** update dependency ai to v3.3.41 ([1b6c649](https://github.com/icoretech/airbroke/commit/1b6c6497fc03f990d184c7c5a0b3ea51cc47da26))
- **deps:** update dependency ai to v3.3.43 ([0f13b44](https://github.com/icoretech/airbroke/commit/0f13b4446f1c4d4ab8acaec9971bdaa14b41becd))
- **deps:** update dependency ai to v3.3.44 ([67306b6](https://github.com/icoretech/airbroke/commit/67306b6990c042e75f99a66dac9c6f9664e0c876))
- **deps:** update dependency ai to v3.4.0 ([2f49509](https://github.com/icoretech/airbroke/commit/2f49509928a6ffde997202e59ef8c3ecf4526566))
- **deps:** update dependency ai to v3.4.1 ([3f03802](https://github.com/icoretech/airbroke/commit/3f03802042bbac62a7f2664d64284cf85116fc82))
- **deps:** update dependency ai to v3.4.2 ([87dc501](https://github.com/icoretech/airbroke/commit/87dc5011ebc4f0caece976e55f8c18731c22bd2d))
- **deps:** update dependency ai to v3.4.3 ([b41a8ee](https://github.com/icoretech/airbroke/commit/b41a8ee3a944763682c350db51dac1551a17a8e1))
- **deps:** update dependency ai to v3.4.4 ([e5de339](https://github.com/icoretech/airbroke/commit/e5de339a9b5e74226fc1408184ff1075963361a3))
- **deps:** update dependency tailwindcss to v3.4.12 ([9b755d7](https://github.com/icoretech/airbroke/commit/9b755d7455e913f7fd527061c0fa4fffdf3987c3))
- **deps:** update dependency tailwindcss to v3.4.13 ([7293ee6](https://github.com/icoretech/airbroke/commit/7293ee6fa9d43b9a0303e4e8473363d9b9803890))
- **deps:** update prisma monorepo to v5.20.0 ([62d5c8f](https://github.com/icoretech/airbroke/commit/62d5c8f44b0bef678e33bd6b7e421c1ceffdc6aa))

## [1.1.63](https://github.com/icoretech/airbroke/compare/v1.1.62...v1.1.63) (2024-09-17)

### Features

- **route.ts:** refactor OpenAI integration to use @ai-sdk/openai for improved functionality and maintainability ([41fc5d5](https://github.com/icoretech/airbroke/commit/41fc5d5fb25ec7b89e54e792c7b12c50b0ce9359))

## [1.1.62](https://github.com/icoretech/airbroke/compare/v1.1.61...v1.1.62) (2024-09-17)

### Bug Fixes

- **deps:** update dependency @headlessui/react to v2.1.3 ([04575a8](https://github.com/icoretech/airbroke/commit/04575a8c80f79ee05545c87e47475a3fb5f4d174))
- **deps:** update dependency @headlessui/react to v2.1.4 ([eb99dbf](https://github.com/icoretech/airbroke/commit/eb99dbf8dce3e5ef590198d19fdff524110cd4a2))
- **deps:** update dependency @headlessui/react to v2.1.5 ([ef190d2](https://github.com/icoretech/airbroke/commit/ef190d22959d211c6f547c6ceff81aaa888fbfc3))
- **deps:** update dependency @headlessui/react to v2.1.6 ([f2fa6f0](https://github.com/icoretech/airbroke/commit/f2fa6f05d7b1444969cfb7ecdd715f46cb227e9f))
- **deps:** update dependency @headlessui/react to v2.1.7 ([7cdb79c](https://github.com/icoretech/airbroke/commit/7cdb79cc9b815f279365b6833850712fc1dcfebb))
- **deps:** update dependency @headlessui/react to v2.1.8 ([a43ff57](https://github.com/icoretech/airbroke/commit/a43ff577fc586dc7c4d06a189f1bf8cc938356d0))
- **deps:** update dependency @tailwindcss/forms to v0.5.8 ([3d81a12](https://github.com/icoretech/airbroke/commit/3d81a121231b1f8c1ac5d54637060889bc4df58e))
- **deps:** update dependency @tailwindcss/forms to v0.5.9 ([62c8b80](https://github.com/icoretech/airbroke/commit/62c8b802d41ecad333f18e21fd67484d8fe201e2))
- **deps:** update dependency ai to v3.3.11 ([10413b2](https://github.com/icoretech/airbroke/commit/10413b2c10b13b353ca4213091222777e05ff9c1))
- **deps:** update dependency ai to v3.3.12 ([0df74a5](https://github.com/icoretech/airbroke/commit/0df74a5cda64726f2888eb0f5bf08113bbd1fd3e))
- **deps:** update dependency ai to v3.3.14 ([20d1c15](https://github.com/icoretech/airbroke/commit/20d1c157c623ecdf7a327ae9caf78ad0a940ea0b))
- **deps:** update dependency ai to v3.3.16 ([f153379](https://github.com/icoretech/airbroke/commit/f1533799d45fd5fdea1e4ccf58cb61d0e60de040))
- **deps:** update dependency ai to v3.3.17 ([a4b91fb](https://github.com/icoretech/airbroke/commit/a4b91fbb0cb4284977aeebbe50c96a88ced18ff4))
- **deps:** update dependency ai to v3.3.19 ([7612c4c](https://github.com/icoretech/airbroke/commit/7612c4c718a68e9e941228e99b2b769c7edcc738))
- **deps:** update dependency ai to v3.3.20 ([ab8b8d6](https://github.com/icoretech/airbroke/commit/ab8b8d642d5993f3ebb35cf1b6305655b649e535))
- **deps:** update dependency ai to v3.3.21 ([8aef0e6](https://github.com/icoretech/airbroke/commit/8aef0e66683fef321cae127c7531f9a585aa4146))
- **deps:** update dependency ai to v3.3.24 ([a59ce1c](https://github.com/icoretech/airbroke/commit/a59ce1c61250908cdea2a1d0113d2717d0dec19e))
- **deps:** update dependency ai to v3.3.25 ([b464b33](https://github.com/icoretech/airbroke/commit/b464b3357b76d3807e88132831efec8d212b44dd))
- **deps:** update dependency ai to v3.3.26 ([2f0e17a](https://github.com/icoretech/airbroke/commit/2f0e17a906ca4e35d5d4a733285250be92367462))
- **deps:** update dependency ai to v3.3.27 ([129d538](https://github.com/icoretech/airbroke/commit/129d53894934219ea295c10660e39e18ddeca820))
- **deps:** update dependency ai to v3.3.28 ([1c26626](https://github.com/icoretech/airbroke/commit/1c266260b3888615777c2fc928ab93d9ed82a505))
- **deps:** update dependency ai to v3.3.30 ([958df72](https://github.com/icoretech/airbroke/commit/958df727ba08b44ffe19da313d83645dcb7f3067))
- **deps:** update dependency ai to v3.3.31 ([87cbca1](https://github.com/icoretech/airbroke/commit/87cbca1360a8cc5ac3b8fe6501fbe93b1739d71a))
- **deps:** update dependency ai to v3.3.33 ([1b8f898](https://github.com/icoretech/airbroke/commit/1b8f8982f1402947c79276a6e363b0db742cec1d))
- **deps:** update dependency ai to v3.3.35 ([ca22220](https://github.com/icoretech/airbroke/commit/ca22220c304fb6150ab3c6cff82c12a137324964))
- **deps:** update dependency ai to v3.3.36 ([cc820e5](https://github.com/icoretech/airbroke/commit/cc820e5b07e87b37d37efa7ce4cb14de3b44f949))
- **deps:** update dependency ai to v3.3.37 ([31b9066](https://github.com/icoretech/airbroke/commit/31b9066e9417e7488d2e45cc650208b7174378d3))
- **deps:** update dependency ai to v3.3.39 ([89993e2](https://github.com/icoretech/airbroke/commit/89993e2bf4e1f97b3645078ebeaeee80f5564e02))
- **deps:** update dependency chart.js to v4.4.4 ([554b49e](https://github.com/icoretech/airbroke/commit/554b49e84ef4e20feaefdfc8faf473db6392b867))
- **deps:** update dependency openai to v4.56.1 ([177ead3](https://github.com/icoretech/airbroke/commit/177ead3cb0f9a23c363ff73f91658e9054a4c1f2))
- **deps:** update dependency openai to v4.57.0 ([fb8327a](https://github.com/icoretech/airbroke/commit/fb8327a680dfa4100f4c78d38ceeb16a1b4d527e))
- **deps:** update dependency openai to v4.57.1 ([a439340](https://github.com/icoretech/airbroke/commit/a439340324f74d8fcc973aadf788f94056fc80db))
- **deps:** update dependency openai to v4.57.3 ([c7b7612](https://github.com/icoretech/airbroke/commit/c7b7612d0a954bccce63dd085fd317b89a8b2cc2))
- **deps:** update dependency openai to v4.58.0 ([a161762](https://github.com/icoretech/airbroke/commit/a161762b9768e0e663d00d544e508330d4461321))
- **deps:** update dependency openai to v4.58.1 ([03a78c9](https://github.com/icoretech/airbroke/commit/03a78c9460bac43ced482dc01857f3786c2f9782))
- **deps:** update dependency openai to v4.58.2 ([8ea4be7](https://github.com/icoretech/airbroke/commit/8ea4be70b5298b4f597cf74d6e716106220fbca8))
- **deps:** update dependency openai to v4.59.0 ([f6b4003](https://github.com/icoretech/airbroke/commit/f6b4003ce55816bc68145c48d0e0e163fdfebb27))
- **deps:** update dependency openai to v4.60.0 ([e3b4d7f](https://github.com/icoretech/airbroke/commit/e3b4d7fa0eaddacee6b9f06932edff1bbb046704))
- **deps:** update dependency openai to v4.61.0 ([338c659](https://github.com/icoretech/airbroke/commit/338c65912a43edb69550fe31d7ba61e48c5b6c70))
- **deps:** update dependency openai to v4.61.1 ([c29e760](https://github.com/icoretech/airbroke/commit/c29e7606c78b0a9ef5e1e564ce8502e66b2d71b1))
- **deps:** update dependency postcss to v8.4.42 ([4d2c196](https://github.com/icoretech/airbroke/commit/4d2c196d1e0c9cf808b048e11fde065df1cf8f5d))
- **deps:** update dependency postcss to v8.4.44 ([4a0c987](https://github.com/icoretech/airbroke/commit/4a0c9877b68ec7894f768243ea40c67f3f37124f))
- **deps:** update dependency postcss to v8.4.45 ([edee710](https://github.com/icoretech/airbroke/commit/edee7108de53201bc4d82e007733a540e1e657d7))
- **deps:** update dependency postcss to v8.4.47 ([015c243](https://github.com/icoretech/airbroke/commit/015c2433727dd4c203fb07154b8b58e2655df1bf))
- **deps:** update dependency tailwindcss to v3.4.11 ([965ca8a](https://github.com/icoretech/airbroke/commit/965ca8afe4b399c74698eefd74ebe83aa89a2c3c))
- **deps:** update dependency typescript to v5.6.2 ([2c0a5a3](https://github.com/icoretech/airbroke/commit/2c0a5a31a88d816d3c61c81bf680b1e45a91847c))
- **deps:** update prisma monorepo to v5.19.0 ([b6e8eee](https://github.com/icoretech/airbroke/commit/b6e8eeed64dc414debb60b6aeadbbae8dde3e488))
- **deps:** update prisma monorepo to v5.19.1 ([20531c0](https://github.com/icoretech/airbroke/commit/20531c0580fa62c5c98052430dc3bf51125a250b))
- **queries:** Postgres: too many bind variables in prepared statement on findMany(), refs https://github.com/icoretech/airbroke/issues/771 ([72e17a1](https://github.com/icoretech/airbroke/commit/72e17a1aa089398efdf3498181d8fa7c77a6dafc))

## [1.1.61](https://github.com/icoretech/airbroke/compare/v1.1.60...v1.1.61) (2024-08-17)

### Features

- **ActionsMenu.tsx:** add MenuButton, MenuItem, MenuItems components for improved UI functionality ([5b5ed8e](https://github.com/icoretech/airbroke/commit/5b5ed8ee3393345b93e939f0bd248e480dfa4a50))
- **ConfirmationDialog.tsx:** add DialogPanel, DialogTitle, TransitionChild components from @headlessui/react for improved accessibility and functionality ([5b5ed8e](https://github.com/icoretech/airbroke/commit/5b5ed8ee3393345b93e939f0bd248e480dfa4a50))
- **Filter.tsx:** add MenuButton, MenuItem, MenuItems components from @headlessui/react for improved accessibility and functionality ([5b5ed8e](https://github.com/icoretech/airbroke/commit/5b5ed8ee3393345b93e939f0bd248e480dfa4a50))
- **package.json:** update "@headlessui/react" dependency to version 2.1.2 for compatibility and new features ([5b5ed8e](https://github.com/icoretech/airbroke/commit/5b5ed8ee3393345b93e939f0bd248e480dfa4a50))
- **SidebarMobile.tsx:** add DialogPanel, TransitionChild components from @headlessui/react for improved accessibility and functionality ([5b5ed8e](https://github.com/icoretech/airbroke/commit/5b5ed8ee3393345b93e939f0bd248e480dfa4a50))
- **Sort.tsx:** add MenuButton, MenuItem, MenuItems components from @headlessui/react for improved accessibility and functionality ([5b5ed8e](https://github.com/icoretech/airbroke/commit/5b5ed8ee3393345b93e939f0bd248e480dfa4a50))
- **ToggleIntake.tsx:** add Field, Label components for improved UI functionality ([5b5ed8e](https://github.com/icoretech/airbroke/commit/5b5ed8ee3393345b93e939f0bd248e480dfa4a50))


### Bug Fixes

- **package.json:** update eslint and eslint-config-next to versions 8.57.0 and 14.2.5 respectively to stay up to date with latest changes and improvements ([5714315](https://github.com/icoretech/airbroke/commit/57143157f5bb1ec6df0f5f10d4e2c3b9568f355c))
- **package.json:** update next and next/bundle-analyzer dependencies to versions 14.2.5 to fix known issues and ensure compatibility ([5714315](https://github.com/icoretech/airbroke/commit/57143157f5bb1ec6df0f5f10d4e2c3b9568f355c))
- **package.json:** update version of "@testing-library/react" to "16.0.0" to match the required version for compatibility with other dependencies ([cb7a2c0](https://github.com/icoretech/airbroke/commit/cb7a2c0db0ef394392edb7a7ecf6b6262ddbc1ed))

## [1.1.60](https://github.com/icoretech/airbroke/compare/v1.1.59...v1.1.60) (2024-08-17)

### Bug Fixes

- **.env.dist:** update AIRBROKE_OPENAI_ENGINE value to 'gpt-4o' for consistency ([8a76fee](https://github.com/icoretech/airbroke/commit/8a76fee2757af36a3655626b04b497fa2c17432c))
- **route.ts:** update default model value to 'gpt-4o' to match the .env configuration and ensure consistency ([8a76fee](https://github.com/icoretech/airbroke/commit/8a76fee2757af36a3655626b04b497fa2c17432c))

## [1.1.59](https://github.com/icoretech/airbroke/compare/v1.1.58...v1.1.59) (2024-08-17)

### Features

- **.env.dist:** update AIRBROKE_OPENAI_ENGINE to 'gpt-4o-latest' for the latest OpenAI engine version ([f1b22ad](https://github.com/icoretech/airbroke/commit/f1b22adb980bd728f6abad091f26b23b192d1012))
- **package.json:** update ai package version to 3.3.9, openai package version to ^4.56.0, @types/node package version to 22.4.0, and npm-check-updates package version to ^17.0.6 ([f1b22ad](https://github.com/icoretech/airbroke/commit/f1b22adb980bd728f6abad091f26b23b192d1012))


### Bug Fixes

- **app/api/completion/route.ts:** update default model to 'gpt-4o-latest' in case AIRBROKE_OPENAI_ENGINE is not set ([f1b22ad](https://github.com/icoretech/airbroke/commit/f1b22adb980bd728f6abad091f26b23b192d1012))
- **deps:** update dependency ai to v3.3.5 ([a03da3d](https://github.com/icoretech/airbroke/commit/a03da3db81ebb51832fbdff63a64cbf28d7a4803))
- **deps:** update dependency ai to v3.3.6 ([ba8049d](https://github.com/icoretech/airbroke/commit/ba8049d05416ba4f4610303b959d895c817eacab))
- **deps:** update dependency openai to v4.55.4 ([e75108e](https://github.com/icoretech/airbroke/commit/e75108e98abb0276da8920a6b3facedcaf7b9dd7))
- **deps:** update dependency openai to v4.55.5 ([d3f8549](https://github.com/icoretech/airbroke/commit/d3f85496b37996cc17513dfce6c0094ec1d7014d))
- **generate-release.yml:** update release-please-action dependency to googleapis to fix broken workflow step ([994575d](https://github.com/icoretech/airbroke/commit/994575d5f48ec5bbc362c3419d0f7e8627566f05))
- **package.json:** update sharp package to version 0.33.5 for bug fixes ([48d3ba4](https://github.com/icoretech/airbroke/commit/48d3ba4a028035810dda94b6b486bdccf6f099ec))
- **package.json:** update tailwindcss package to version 3.4.10 for the latest features and improvements ([48d3ba4](https://github.com/icoretech/airbroke/commit/48d3ba4a028035810dda94b6b486bdccf6f099ec))

## [1.1.58](https://github.com/icoretech/airbroke/compare/v1.1.57...v1.1.58) (2024-08-09)

### Bug Fixes

- **deps:** update dependency ai to v3.2.36 ([7fd4757](https://github.com/icoretech/airbroke/commit/7fd4757722a1931bd831e431b1cb89bc39961680))
- **deps:** update dependency ai to v3.2.37 ([f642cc9](https://github.com/icoretech/airbroke/commit/f642cc975926a63b79a6e529e6173717959c2375))
- **deps:** update dependency ai to v3.2.38 ([8a9700d](https://github.com/icoretech/airbroke/commit/8a9700d1ffc54a5cc62b53d220561c448b5edf19))
- **deps:** update dependency ai to v3.2.40 ([454346a](https://github.com/icoretech/airbroke/commit/454346a341f0052cfbdd4df357123e5f6a886434))
- **deps:** update dependency ai to v3.2.41 ([94e3781](https://github.com/icoretech/airbroke/commit/94e3781bb7782a160e26d5fcd7ec3de91dad82c9))
- **deps:** update dependency ai to v3.2.45 ([f196fba](https://github.com/icoretech/airbroke/commit/f196fba3fba6ad6ef8bd12c54e71c66449dda8d5))
- **deps:** update dependency ai to v3.3.0 ([2a8b716](https://github.com/icoretech/airbroke/commit/2a8b716b290fba72d038873a6c9b889db7ad8c54))
- **deps:** update dependency ai to v3.3.2 ([b386c39](https://github.com/icoretech/airbroke/commit/b386c392b1cbffbeb4554912846414081e8178c1))
- **deps:** update dependency ai to v3.3.3 ([#682](https://github.com/icoretech/airbroke/issues/682)) ([bc3f42f](https://github.com/icoretech/airbroke/commit/bc3f42f9bf40998073a9845a9c235b5fcd40fd8c))
- **deps:** update dependency ai to v3.3.4 ([8b17213](https://github.com/icoretech/airbroke/commit/8b1721398a16dbb70639a9cbcf9587d5d149fbac))
- **deps:** update dependency autoprefixer to v10.4.20 ([93bc308](https://github.com/icoretech/airbroke/commit/93bc308a384d9891f0a0938ab28c597ecc5a8c2e))
- **deps:** update dependency openai to v4.53.1 ([8d69da3](https://github.com/icoretech/airbroke/commit/8d69da340c9cd5089f74350f90de0355cdd43b61))
- **deps:** update dependency openai to v4.53.2 ([ed44e5e](https://github.com/icoretech/airbroke/commit/ed44e5e2a6577331393ffa7ba4a6fbd66da6ad6d))
- **deps:** update dependency openai to v4.54.0 ([6db0cc9](https://github.com/icoretech/airbroke/commit/6db0cc95b4739d5ef81946b7101a0006d255ea14))
- **deps:** update dependency openai to v4.55.0 ([e9962c5](https://github.com/icoretech/airbroke/commit/e9962c5a15940d26b5fdcb848d249eedf37ccf19))
- **deps:** update dependency openai to v4.55.1 ([f2952bc](https://github.com/icoretech/airbroke/commit/f2952bc4693c34a136e03b62dc6ca84ce51d3169))
- **deps:** update dependency openai to v4.55.3 ([#687](https://github.com/icoretech/airbroke/issues/687)) ([678a1c1](https://github.com/icoretech/airbroke/commit/678a1c1cdd8e80cca7fc9fe78238d152e276848e))
- **deps:** update dependency postcss to v8.4.41 ([38bfa55](https://github.com/icoretech/airbroke/commit/38bfa554c7c1681ee816470f6261b3bef68ec4b2))
- **deps:** update dependency tailwindcss to v3.4.7 ([a086dd4](https://github.com/icoretech/airbroke/commit/a086dd4740a2377e7724b39f08dfc64cc12ad473))
- **deps:** update dependency tailwindcss to v3.4.9 ([17b571e](https://github.com/icoretech/airbroke/commit/17b571ef83c80f943bb6ad8fc0a80279edc0ecd5))
- **deps:** update prisma monorepo to v5.18.0 ([4e43599](https://github.com/icoretech/airbroke/commit/4e435993d0e38a8ed6463faa46c6717421ceb299))

## [1.1.57](https://github.com/icoretech/airbroke/compare/v1.1.56...v1.1.57) (2024-07-25)

### Bug Fixes

- **deps:** update dependency ai to v3.1.13 ([8b0bd66](https://github.com/icoretech/airbroke/commit/8b0bd66d26a8f3212c059fa8b77f303747aa8a4f))
- **deps:** update dependency ai to v3.1.14 ([2738e26](https://github.com/icoretech/airbroke/commit/2738e26883d7065829f22fba40c9f58cba109bcf))
- **deps:** update dependency ai to v3.1.15 ([dc3055e](https://github.com/icoretech/airbroke/commit/dc3055e02e0203001a4d448518836309892c49f2))
- **deps:** update dependency ai to v3.1.16 ([f09e833](https://github.com/icoretech/airbroke/commit/f09e833879d3368901b24a42c15126c600799b1f))
- **deps:** update dependency ai to v3.1.17 ([f456e9a](https://github.com/icoretech/airbroke/commit/f456e9af2965e8d3830d6d501c3602cd2f376c54))
- **deps:** update dependency ai to v3.1.18 ([9722d81](https://github.com/icoretech/airbroke/commit/9722d81864a16848cf81e1e737ee58dfb6ccfc7c))
- **deps:** update dependency ai to v3.1.19 ([86bc3bc](https://github.com/icoretech/airbroke/commit/86bc3bc1836f4676601f21e6148d8e80d7666111))
- **deps:** update dependency ai to v3.1.21 ([6b3ccb0](https://github.com/icoretech/airbroke/commit/6b3ccb00f44f1655f379173ca82f1534a614168f))
- **deps:** update dependency ai to v3.1.22 ([1152f99](https://github.com/icoretech/airbroke/commit/1152f996f79ed34fbf30a3cb26c7e5cfd290a95e))
- **deps:** update dependency ai to v3.1.23 ([97e4742](https://github.com/icoretech/airbroke/commit/97e47422793e9b8b95601e43ac9b259f06fc815e))
- **deps:** update dependency ai to v3.1.26 ([ceb5ad7](https://github.com/icoretech/airbroke/commit/ceb5ad7a82552a7e88a0896b4a1ceaf4d5aa3415))
- **deps:** update dependency ai to v3.1.27 ([642c2e4](https://github.com/icoretech/airbroke/commit/642c2e41e77f3eab297bdb1a9698c7ea2b602736))
- **deps:** update dependency ai to v3.1.28 ([2e3a82e](https://github.com/icoretech/airbroke/commit/2e3a82e5f6f6d593bd93cc3a263e884838d9d9bd))
- **deps:** update dependency ai to v3.1.30 ([5ea64cf](https://github.com/icoretech/airbroke/commit/5ea64cfa45803dc415018b35d27350f41c59905c))
- **deps:** update dependency ai to v3.1.31 ([7370f72](https://github.com/icoretech/airbroke/commit/7370f725426383b2a324644ee83422b953b3514f))
- **deps:** update dependency ai to v3.1.32 ([beaa87d](https://github.com/icoretech/airbroke/commit/beaa87dad29ef9bd1060b7a1c91282cb0a0e3e34))
- **deps:** update dependency ai to v3.1.33 ([c34aecd](https://github.com/icoretech/airbroke/commit/c34aecde1c3baed993e6bd55f23ed98cb583ec00))
- **deps:** update dependency ai to v3.1.35 ([fab9825](https://github.com/icoretech/airbroke/commit/fab982583d1d64c4865ac7bfb7752ebe7f156f2d))
- **deps:** update dependency ai to v3.1.36 ([5f67177](https://github.com/icoretech/airbroke/commit/5f67177eb5c9b273b63e14028b33fbec0146d6d9))
- **deps:** update dependency ai to v3.1.37 ([dae5453](https://github.com/icoretech/airbroke/commit/dae5453bc89f68bf983a09cf53ae8cb74c9d66d5))
- **deps:** update dependency ai to v3.2.0 ([9444e62](https://github.com/icoretech/airbroke/commit/9444e62ce56a0521d4f1d26f2a75cf7537075383))
- **deps:** update dependency ai to v3.2.1 ([199ce65](https://github.com/icoretech/airbroke/commit/199ce653d37b82fca491c7228a0fe22dc091d802))
- **deps:** update dependency ai to v3.2.10 ([215495e](https://github.com/icoretech/airbroke/commit/215495e7fd15cf1db981baa7c86058ae82f73ebb))
- **deps:** update dependency ai to v3.2.11 ([f0f0f76](https://github.com/icoretech/airbroke/commit/f0f0f76becd4733ff39c0929740b5411dea697c2))
- **deps:** update dependency ai to v3.2.14 ([cd58492](https://github.com/icoretech/airbroke/commit/cd58492340fd820dcd0e488378ba03bcccdbf1f1))
- **deps:** update dependency ai to v3.2.15 ([3f3e809](https://github.com/icoretech/airbroke/commit/3f3e8097755e64be16e378b5a0ada3a171ba74ab))
- **deps:** update dependency ai to v3.2.16 ([0fadd24](https://github.com/icoretech/airbroke/commit/0fadd247f5f4532337e40571e590d65a4ecbead7))
- **deps:** update dependency ai to v3.2.17 ([8f7cd3a](https://github.com/icoretech/airbroke/commit/8f7cd3a3487668adb62e1d734cd7d9516e454118))
- **deps:** update dependency ai to v3.2.18 ([b9ee76c](https://github.com/icoretech/airbroke/commit/b9ee76c6f38fb04b0622307c488829e73d49f4a4))
- **deps:** update dependency ai to v3.2.19 ([f8067ff](https://github.com/icoretech/airbroke/commit/f8067ffe45109d57d52de9e9816425f25195b102))
- **deps:** update dependency ai to v3.2.20 ([f4a5601](https://github.com/icoretech/airbroke/commit/f4a5601a71393f8a8f2621b8e4a95987e003adc7))
- **deps:** update dependency ai to v3.2.22 ([3082e43](https://github.com/icoretech/airbroke/commit/3082e43d5777cd1a5356ee36e0741b4f7ab813e9))
- **deps:** update dependency ai to v3.2.23 ([5770926](https://github.com/icoretech/airbroke/commit/57709269d3e3b78bfb26debe113efc594e828612))
- **deps:** update dependency ai to v3.2.24 ([3c3d6fd](https://github.com/icoretech/airbroke/commit/3c3d6fd814bed3e5a99b3f272d588f4100bcc82b))
- **deps:** update dependency ai to v3.2.27 ([#642](https://github.com/icoretech/airbroke/issues/642)) ([e02dffb](https://github.com/icoretech/airbroke/commit/e02dffb7295956276bc1a9f64beddbc4c6946c6f))
- **deps:** update dependency ai to v3.2.30 ([dee1471](https://github.com/icoretech/airbroke/commit/dee14714f1c25012add3feeb2ce10eed8730f340))
- **deps:** update dependency ai to v3.2.32 ([7bd0407](https://github.com/icoretech/airbroke/commit/7bd04076a5ce43acb7cc8c0e9b5479559f0ec363))
- **deps:** update dependency ai to v3.2.33 ([cec3955](https://github.com/icoretech/airbroke/commit/cec39559471aad0b83fffa58bbeb7adeb232a51a))
- **deps:** update dependency ai to v3.2.34 ([cffc028](https://github.com/icoretech/airbroke/commit/cffc028e2dd0375d1661a3592b477749be2cdfa8))
- **deps:** update dependency ai to v3.2.35 ([e63fe64](https://github.com/icoretech/airbroke/commit/e63fe64bdd9d99f237b1d2eaa3ae467263ab311c))
- **deps:** update dependency ai to v3.2.5 ([5eeafac](https://github.com/icoretech/airbroke/commit/5eeafaced03ba57cf17da7f694d53857fad72b08))
- **deps:** update dependency ai to v3.2.7 ([1716155](https://github.com/icoretech/airbroke/commit/17161557dd84a1ba63325a236422afaaaf5de073))
- **deps:** update dependency ai to v3.2.8 ([d667fec](https://github.com/icoretech/airbroke/commit/d667fecd6f14900916b5674dc788cc44eb97dc8c))
- **deps:** update dependency ai to v3.2.9 ([e195230](https://github.com/icoretech/airbroke/commit/e195230bc01df560e0068eb6ba2ff517c49bdf6d))
- **deps:** update dependency chance to v1.1.12 ([e891d82](https://github.com/icoretech/airbroke/commit/e891d8291427c0952657c51aef87b1b15cb291a9))
- **deps:** update dependency openai to v4.47.2 ([33e0976](https://github.com/icoretech/airbroke/commit/33e09769f87d35220604517708570bf6118f8a65))
- **deps:** update dependency openai to v4.47.3 ([5082acd](https://github.com/icoretech/airbroke/commit/5082acd03389fc095b027d093f9156c5890b9685))
- **deps:** update dependency openai to v4.48.1 ([84e0759](https://github.com/icoretech/airbroke/commit/84e0759b3401062372a5b2a2c8778d220eca81bd))
- **deps:** update dependency openai to v4.48.2 ([8858b71](https://github.com/icoretech/airbroke/commit/8858b711f322ba099345341cf0cba8db62ca9afc))
- **deps:** update dependency openai to v4.48.3 ([02c46f2](https://github.com/icoretech/airbroke/commit/02c46f2fb6d8634fcce1b60afb068d0375e399e9))
- **deps:** update dependency openai to v4.49.0 ([987e6bb](https://github.com/icoretech/airbroke/commit/987e6bb69d9bd79522c12137d32823e6e17e8434))
- **deps:** update dependency openai to v4.49.1 ([621e64d](https://github.com/icoretech/airbroke/commit/621e64d40ed9140090da74a1be46a5cc6ca05c38))
- **deps:** update dependency openai to v4.50.0 ([148cdfa](https://github.com/icoretech/airbroke/commit/148cdfa62b39e30987478b967e6f1cf37e35f20e))
- **deps:** update dependency openai to v4.51.0 ([edad545](https://github.com/icoretech/airbroke/commit/edad5458ecdd61a96d6e3909464ed9483ee5decd))
- **deps:** update dependency openai to v4.52.0 ([e18ca21](https://github.com/icoretech/airbroke/commit/e18ca21b908c1ff4bd1030ae15be162355275bc2))
- **deps:** update dependency openai to v4.52.1 ([e09481c](https://github.com/icoretech/airbroke/commit/e09481c80414c5bdf7cef637bd9a25f9bd537d5b))
- **deps:** update dependency openai to v4.52.2 ([c81372b](https://github.com/icoretech/airbroke/commit/c81372be244a2a16f82cd21cc4a3157663f9d4e2))
- **deps:** update dependency openai to v4.52.3 ([3c84432](https://github.com/icoretech/airbroke/commit/3c844320e4cc84ee5c8d626006233b9898a9e2dc))
- **deps:** update dependency openai to v4.52.4 ([196d0d1](https://github.com/icoretech/airbroke/commit/196d0d1cc4d29ff480026cb6780473aaebde6dad))
- **deps:** update dependency openai to v4.52.5 ([fe9fac8](https://github.com/icoretech/airbroke/commit/fe9fac8653b73cdced472ce1c4ef2a1a82c810b5))
- **deps:** update dependency openai to v4.52.7 ([c4452ad](https://github.com/icoretech/airbroke/commit/c4452ad9c08497712a3b9eb5784025213a416d95))
- **deps:** update dependency openai to v4.53.0 ([c7e9713](https://github.com/icoretech/airbroke/commit/c7e971383a4ca7752f6c96e4f6da642495c964ce))
- **deps:** update dependency postcss to v8.4.39 ([99a19c5](https://github.com/icoretech/airbroke/commit/99a19c5efc22a5d2892ac63972d09649e7d1b68b))
- **deps:** update dependency postcss to v8.4.40 ([a37139d](https://github.com/icoretech/airbroke/commit/a37139d6ce2ae9be94fba38e5279d55de9e2db50))
- **deps:** update dependency tailwindcss to v3.4.4 ([d725325](https://github.com/icoretech/airbroke/commit/d72532530f4147a03498b3ceb4ba9df229a50545))
- **deps:** update dependency tailwindcss to v3.4.5 ([8ca0217](https://github.com/icoretech/airbroke/commit/8ca0217346a94bf132aaacdbc9c1282db68e2eda))
- **deps:** update dependency tailwindcss to v3.4.6 ([8e345ef](https://github.com/icoretech/airbroke/commit/8e345efe0ad4217fd9e30834da161fef8640f97a))
- **deps:** update dependency typescript to v5.5.2 ([dfcbe5e](https://github.com/icoretech/airbroke/commit/dfcbe5e6db249b65694273a525703b6be984d0fa))
- **deps:** update dependency typescript to v5.5.3 ([cb5d373](https://github.com/icoretech/airbroke/commit/cb5d373f533ef1f6aef7c0fad7d9966583560952))
- **deps:** update dependency typescript to v5.5.4 ([bd6ff82](https://github.com/icoretech/airbroke/commit/bd6ff82bc69e389f08d95c18373e73f20b03f946))
- **deps:** update prisma monorepo to v5.15.0 ([28b2c17](https://github.com/icoretech/airbroke/commit/28b2c177093774b5f4260eb2f98be1478e67f1c1))
- **deps:** update prisma monorepo to v5.15.1 ([5540e29](https://github.com/icoretech/airbroke/commit/5540e2950be4ddda8b40563698b5b646910b5f45))
- **deps:** update prisma monorepo to v5.16.0 ([f64ef04](https://github.com/icoretech/airbroke/commit/f64ef04930b68131c94d847959528dfd993198b2))
- **deps:** update prisma monorepo to v5.16.1 ([f19059b](https://github.com/icoretech/airbroke/commit/f19059bd7d56752cf1f87aea7c55bfe52668296a))
- **deps:** update prisma monorepo to v5.16.2 ([662a4a0](https://github.com/icoretech/airbroke/commit/662a4a0a9b53feaa16596293e372bfbe13e3a3c3))
- **deps:** update prisma monorepo to v5.17.0 ([9637e71](https://github.com/icoretech/airbroke/commit/9637e7148adcced1beee7b452abe77538f653cfa))

## [1.1.56](https://github.com/icoretech/airbroke/compare/v1.1.55...v1.1.56) (2024-05-18)

### Bug Fixes

- **deps:** update dependency ai to v3.1.0 ([#437](https://github.com/icoretech/airbroke/issues/437)) ([7f6edd7](https://github.com/icoretech/airbroke/commit/7f6edd772a6359047ad34a78bfdef9db960d8f5e))
- **deps:** update dependency ai to v3.1.1 ([b6d6dc5](https://github.com/icoretech/airbroke/commit/b6d6dc5a101f9b93f0f9c3e747dc8dd5edc0523a))
- **deps:** update dependency ai to v3.1.11 ([76d8e24](https://github.com/icoretech/airbroke/commit/76d8e245ab16cc3e65900cd253b798df9fa8ae5b))
- **deps:** update dependency ai to v3.1.12 ([2fdeb45](https://github.com/icoretech/airbroke/commit/2fdeb450ce0ee90045e1de9eed6faac222aadc53))
- **deps:** update dependency ai to v3.1.2 ([da1b049](https://github.com/icoretech/airbroke/commit/da1b04961f5f7ee4454809682e6b3d3f37e0b59f))
- **deps:** update dependency ai to v3.1.3 ([55a9bc0](https://github.com/icoretech/airbroke/commit/55a9bc0a2e770a986db7e8be3129fc78e4ae2dba))
- **deps:** update dependency ai to v3.1.4 ([d67fc38](https://github.com/icoretech/airbroke/commit/d67fc3838d1ce54491cca637268a4cebcd22491a))
- **deps:** update dependency ai to v3.1.5 ([0db4252](https://github.com/icoretech/airbroke/commit/0db42521e31ae2a4f692df3b9fc4b6785b9293b3))
- **deps:** update dependency ai to v3.1.7 ([75300d5](https://github.com/icoretech/airbroke/commit/75300d591468f1bb22b482b561f8da2e847a33a8))
- **deps:** update dependency ai to v3.1.8 ([f79b598](https://github.com/icoretech/airbroke/commit/f79b59836d64a53771865f310cf896139d398145))
- **deps:** update dependency ai to v3.1.9 ([72652d2](https://github.com/icoretech/airbroke/commit/72652d27ad2718cf4b5bfdccb448e1d3c3b0d7b1))
- **deps:** update dependency chart.js to v4.4.3 ([36e4e0b](https://github.com/icoretech/airbroke/commit/36e4e0b87d39463c6719d47ecdfdee42f921349d))
- **deps:** update dependency octokit to v3.2.1 ([805516b](https://github.com/icoretech/airbroke/commit/805516b7a3bea5fc1daeac90bd9ba2534ecf67a9))
- **deps:** update dependency openai to v4.39.1 ([#480](https://github.com/icoretech/airbroke/issues/480)) ([5df998b](https://github.com/icoretech/airbroke/commit/5df998bc833398e0457309d7c57f4be0ecd8f076))
- **deps:** update dependency openai to v4.40.0 ([77e371e](https://github.com/icoretech/airbroke/commit/77e371e889d631c63140202dd1653f9e6b094a6d))
- **deps:** update dependency openai to v4.40.1 ([6c94c09](https://github.com/icoretech/airbroke/commit/6c94c0933894f907e3e59b7f0ba58e19e7d57820))
- **deps:** update dependency openai to v4.40.2 ([719833a](https://github.com/icoretech/airbroke/commit/719833a3f1b8ec132739f9ab99565a9c76937b68))
- **deps:** update dependency openai to v4.41.0 ([b6cf30f](https://github.com/icoretech/airbroke/commit/b6cf30f839caded6a8916fa72f70706b0de0d14b))
- **deps:** update dependency openai to v4.41.1 ([21af035](https://github.com/icoretech/airbroke/commit/21af035ce00050ada7e9806a6cbce41a658c5cd7))
- **deps:** update dependency openai to v4.42.0 ([d40fb5b](https://github.com/icoretech/airbroke/commit/d40fb5b74b8b5853f2da67b366c56f3e19262e79))
- **deps:** update dependency openai to v4.43.0 ([e9c6a16](https://github.com/icoretech/airbroke/commit/e9c6a16000488104857c102e6e9f872d48b7b7fc))
- **deps:** update dependency openai to v4.44.0 ([0d258b6](https://github.com/icoretech/airbroke/commit/0d258b6c21bcc697f4a9d5c19f3b701380cdd1ce))
- **deps:** update dependency openai to v4.45.0 ([85679a8](https://github.com/icoretech/airbroke/commit/85679a893b64e557f0b28e8ae275d569673fc33b))
- **deps:** update dependency openai to v4.46.1 ([616bf82](https://github.com/icoretech/airbroke/commit/616bf820ac9bea1ac2f582a729a9d6e79f2c0650))
- **deps:** update dependency openai to v4.47.0 ([686cae9](https://github.com/icoretech/airbroke/commit/686cae97061a626fb245894c24ba038338c6d67a))
- **deps:** update dependency sharp to v0.33.4 ([6e214bb](https://github.com/icoretech/airbroke/commit/6e214bbfe4b9ae0640d0afa37ea6320a7076a7fb))
- **deps:** update prisma monorepo to v5.14.0 ([02c4892](https://github.com/icoretech/airbroke/commit/02c48928b4afd4bff9fb7d7160a1b1d846608321))

## [1.1.55](https://github.com/icoretech/airbroke/compare/v1.1.54...v1.1.55) (2024-04-30)

### Features

- **release-please-config.json:** add release-please configuration for airbroke package with node release type and always-bump-patch versioning ([61798d0](https://github.com/icoretech/airbroke/commit/61798d0933852a7d06a8353cb528544077a7cb01))
- **release-please-config.json:** set release-type field to "node" to specify the type of release being performed ([dd98ee2](https://github.com/icoretech/airbroke/commit/dd98ee23f5815d550e1122012621565cc004851a))

## [1.2.0](https://github.com/icoretech/airbroke/compare/airbroke-v1.1.54...airbroke-v1.2.0) (2024-04-30)

### Features

- **.drone.jsonnet:** add support for building and pushing Docker images only when on the main branch ([adf3d4a](https://github.com/icoretech/airbroke/commit/adf3d4ab6e910fc23866cbe99429a93526db3c63))
- **.drone.jsonnet:** add support for building Docker images without pushing when on any branch other than main ([adf3d4a](https://github.com/icoretech/airbroke/commit/adf3d4ab6e910fc23866cbe99429a93526db3c63))
- **.env.dist:** add AIRBROKE_CACHE environment variable to enable resource caching (experimental) ([9daf70b](https://github.com/icoretech/airbroke/commit/9daf70bb4a40b3e3e08ca6713895cf5b7067ddf9))
- **.env.dist:** update AIRBROKE_CORS_ORIGINS value to use a more generic domain name for the example browser app deployment ([36b0050](https://github.com/icoretech/airbroke/commit/36b0050bd238a3b17b912b3e9e6714dc061b7c5b))
- add @testing-library/jest-dom/extend-expect import to testSetup.ts to extend jest-dom matchers ([c2a9cd6](https://github.com/icoretech/airbroke/commit/c2a9cd69090c44f701963fcff46fbec5fb49a5c0))
- add npm-check-updates scripts to package.json to check and update dependencies ([b13c66d](https://github.com/icoretech/airbroke/commit/b13c66df9383c44fd6326641f8c4ff5926f64c11))
- add test_next_data volume to docker-compose.yml to persist .next folder between test runs ([c2a9cd6](https://github.com/icoretech/airbroke/commit/c2a9cd69090c44f701963fcff46fbec5fb49a5c0))
- **AI.tsx:** add buttons to toggle between regular and detailed completion requests ([d5f7968](https://github.com/icoretech/airbroke/commit/d5f7968a93c9548205a30c7849d97e5dfd0d745c))
- **AI.tsx:** add support for 'isDetailMode' state to determine whether to include extra data in the completion request, closes https://github.com/icoretech/airbroke/issues/74 ([d5f7968](https://github.com/icoretech/airbroke/commit/d5f7968a93c9548205a30c7849d97e5dfd0d745c))
- **ai/route.ts:** add support for AIRBROKE_OPENAI_ORGANIZATION environment variable to be able to use OpenAI API with organization key ([7eba281](https://github.com/icoretech/airbroke/commit/7eba2810457280fa5722b9820038e9f7ee07823e))
- **Backtrace.tsx:** add plain text copy button to backtrace component ([19e9746](https://github.com/icoretech/airbroke/commit/19e974622c2e3e97da93e95888539633c24b88e6))
- **completion/route.ts:** use vercel/ai instead of chatgpt, closes https://github.com/icoretech/airbroke/issues/101 ([b7c487b](https://github.com/icoretech/airbroke/commit/b7c487be68ffeae09e7d9d6eeb1d7d7a6465f288))
- **DangerZone.tsx:** add toggle intake component to danger zone card, closes https://github.com/icoretech/airbroke/issues/52 ([b28a057](https://github.com/icoretech/airbroke/commit/b28a057a2ee5cc8dd504c73f7e90758486a6c188))
- **db.ts:** add support for excluding logging when running in a testing environment by checking the value of TESTING environment variable ([6123d12](https://github.com/icoretech/airbroke/commit/6123d12f3891199bd429792b9626e5bbf9299c50))
- **db.ts:** refactor prisma initialization ([a513e31](https://github.com/icoretech/airbroke/commit/a513e31921133efa5316be1bb02a6f8150063007))
- **db.ts:** update PrismaClient initialization to include query logging in development environment ([6e0c4d7](https://github.com/icoretech/airbroke/commit/6e0c4d7a87f12ad8904d80addaef74cb653d03aa))
- disable caching on individual pages, make use of our customCache ([2e17c20](https://github.com/icoretech/airbroke/commit/2e17c2090a2211cc995da70f4a7fd24bb449c430))
- enhance transitions for mobile sidebar ([85f483a](https://github.com/icoretech/airbroke/commit/85f483a38ca19bf81daea2fedd57005c709ee6db))
- **Form.tsx:** add button to create a project without a repository and handle form submission when no repository is provided ([198cb3d](https://github.com/icoretech/airbroke/commit/198cb3dd5be3aaa90ec96921352ab7f0a3df4b0a))
- **lib/cache.ts:** add customCache function to enable caching of function results ([9daf70b](https://github.com/icoretech/airbroke/commit/9daf70bb4a40b3e3e08ca6713895cf5b7067ddf9))
- **migration.sql:** add migration to make repo_branch field optional in projects table ([c528e80](https://github.com/icoretech/airbroke/commit/c528e806a7577ee39db2f2f07ed478e072fb5f0d))
- **next.config.js:** add logging configuration based on AIRBROKE_LOG_LEVEL environment variable to enable verbose logging if set to 'verbose' ([264015c](https://github.com/icoretech/airbroke/commit/264015c8b6c3df355696fe1fdc93a439f8d3728e))
- **not-found.tsx:** add NotFound component, this might allow next.js to skip a whole renderer process at runtime, because at the moment the 404 page is recognized as a pages app ([98a2a1c](https://github.com/icoretech/airbroke/commit/98a2a1c04187222482ec741ebcea0d290176cf00))
- **notices.ts:** add _fetchNoticeIdsByProjectId and _fetchNoticeEnvs helper functions to encapsulate database queries for fetching notice IDs and environments by project ID ([334dfee](https://github.com/icoretech/airbroke/commit/334dfeeb7f4b14980bba9c52816ab776251da756))
- **notices.ts:** add support for limiting the number of notices returned by getNotices function ([8d09776](https://github.com/icoretech/airbroke/commit/8d09776002d27459919d452ca581c272a7bffa5c))
- **occurrence:** add resolve button to occurrence page and table to allow users to mark an occurrence as resolved or reinstate it, refs https://github.com/icoretech/airbroke/issues/33 ([b6ce009](https://github.com/icoretech/airbroke/commit/b6ce009bbba92277cf0384512202762e8b51194f))
- **occurrence:** add resolved_at field to occurrence model to track when an occurrence was resolved ([b6ce009](https://github.com/icoretech/airbroke/commit/b6ce009bbba92277cf0384512202762e8b51194f))
- **Overview.tsx:** add project status to project overview ([b28a057](https://github.com/icoretech/airbroke/commit/b28a057a2ee5cc8dd504c73f7e90758486a6c188))
- **package.json:** add 'npm-check-updates' as a new dev dependency to manage package updates ([486043d](https://github.com/icoretech/airbroke/commit/486043d6e17d7ce5c75ab307c91e56ebbdb28d8e))
- **package.json:** update next.js and related packages to stable version 13.4.5 ([ace107a](https://github.com/icoretech/airbroke/commit/ace107a3686021e1c86bcbbd0a614b9c4d798841))
- **page.tsx:** mobile tabs, refs https://github.com/icoretech/airbroke/issues/24 ([58fa86b](https://github.com/icoretech/airbroke/commit/58fa86bdb213ed414f2e8ed12e1303d02b28af0d))
- **page.tsx:** responsive tabs in project edit, closes https://github.com/icoretech/airbroke/issues/24 ([6f16168](https://github.com/icoretech/airbroke/commit/6f161681bc07413ee1996a1af892b08ec1637809))
- **projectActions.ts:** add functionality to create a project without a repository when no data is provided ([198cb3d](https://github.com/icoretech/airbroke/commit/198cb3dd5be3aaa90ec96921352ab7f0a3df4b0a))
- **project:** add Edit component to allow users to edit project information, closes https://github.com/icoretech/airbroke/issues/14 ([c528e80](https://github.com/icoretech/airbroke/commit/c528e806a7577ee39db2f2f07ed478e072fb5f0d))
- **projects.ts:** add caching to the getProjectById function ([6e0c4d7](https://github.com/icoretech/airbroke/commit/6e0c4d7a87f12ad8904d80addaef74cb653d03aa))
- **projects.ts:** add caching to the getProjects function ([6e0c4d7](https://github.com/icoretech/airbroke/commit/6e0c4d7a87f12ad8904d80addaef74cb653d03aa))
- **projects.ts:** add caching to the getProjectsGroupedByOrganization function ([6e0c4d7](https://github.com/icoretech/airbroke/commit/6e0c4d7a87f12ad8904d80addaef74cb653d03aa))
- **projects.ts:** add updateProject function to update project data with form data ([c528e80](https://github.com/icoretech/airbroke/commit/c528e806a7577ee39db2f2f07ed478e072fb5f0d))
- **projects.ts:** add zod, zod-error, and zod-form-data dependencies to validate form data ([c528e80](https://github.com/icoretech/airbroke/commit/c528e806a7577ee39db2f2f07ed478e072fb5f0d))
- **queries/notices.ts:** add caching to fetchNotices and fetchNoticeById functions ([6e0c4d7](https://github.com/icoretech/airbroke/commit/6e0c4d7a87f12ad8904d80addaef74cb653d03aa))
- **queries/occurrenceBookmarks.ts:** add caching to fetchOccurrenceBookmarks function ([6e0c4d7](https://github.com/icoretech/airbroke/commit/6e0c4d7a87f12ad8904d80addaef74cb653d03aa))
- **queries/occurrences.ts:** add caching to fetchOccurrences function ([6e0c4d7](https://github.com/icoretech/airbroke/commit/6e0c4d7a87f12ad8904d80addaef74cb653d03aa))
- **route.ts:** add support for 'sendExtraData' query parameter to include extra data in the prompt for error handling ([d5f7968](https://github.com/icoretech/airbroke/commit/d5f7968a93c9548205a30c7849d97e5dfd0d745c))
- **route.ts:** truncate the prompt to fit within the OpenAI token limit of 4096 tokens ([d5f7968](https://github.com/icoretech/airbroke/commit/d5f7968a93c9548205a30c7849d97e5dfd0d745c))
- **route.ts:** update default OpenAI engine model from 'gpt-4' to 'gpt-3.5-turbo' if nothing is set ([07d4f9f](https://github.com/icoretech/airbroke/commit/07d4f9fa301227cd734dcf1fc5e5b580b739d739))
- **route.ts:** update OpenAI initialization to use the new OpenAI constructor and include organization parameter if available ([e68163c](https://github.com/icoretech/airbroke/commit/e68163cd0e10826c71f7002a1f1b972dcac5c127))
- **route.ts:** use configurable OpenAI engine from environment variable AIRBROKE_OPENAI_ENGINE ([a3a695f](https://github.com/icoretech/airbroke/commit/a3a695fa82a8f81a008bf5a9caf83375ec79ecbd))
- **schema.prisma:** make repo_branch field optional ([c528e80](https://github.com/icoretech/airbroke/commit/c528e806a7577ee39db2f2f07ed478e072fb5f0d))
- **sidebar:** Implement hybrid approach for "Bookmarks" link active state ([70c1c62](https://github.com/icoretech/airbroke/commit/70c1c626d43092f6804cfbc6a04c4fc06af1e65b))
- **SparkLine.tsx:** add Sparkline component to render a line chart based on provided data, to be used later ([859fb84](https://github.com/icoretech/airbroke/commit/859fb8454c489f746269493c7e41db609398361a))
- switch to fork of react-icons ([64b8d49](https://github.com/icoretech/airbroke/commit/64b8d49a04c4e8965628f0b7caf0f806b8d3c645))
- **ToggleIntake.tsx:** add toggle intake component to allow pausing and resuming of project data intake ([b28a057](https://github.com/icoretech/airbroke/commit/b28a057a2ee5cc8dd504c73f7e90758486a6c188))


### Bug Fixes

- **ActionsMenu.tsx:** update z-index value in ProjectActionsMenu component to prevent overlap with other elements ([e4d9d5f](https://github.com/icoretech/airbroke/commit/e4d9d5fa0909671f8b38d997d4dbef933c272fd0))
- **AI.tsx:** scroll textarea to bottom when completion or error changes ([a3a695f](https://github.com/icoretech/airbroke/commit/a3a695fa82a8f81a008bf5a9caf83375ec79ecbd))
- **airbrakeActions.ts:** change import statement for revalidatePath from 'next/cache' to 'next/cache' to fix import error ([71b819d](https://github.com/icoretech/airbroke/commit/71b819dc851200166c352c9ea611c02009f37fd5))
- **airbrakeActions.ts:** change revalidatePath calls to revalidateTag to fix deprecated method call and improve caching ([71b819d](https://github.com/icoretech/airbroke/commit/71b819dc851200166c352c9ea611c02009f37fd5))
- **api/ai/route.ts:** change import statement for prisma to use default import ([0e14177](https://github.com/icoretech/airbroke/commit/0e141777cecc5129f294b5e4e1560b2ea5a11fdc))
- **api/hc/route.ts:** change import statement for prisma to use default import ([0e14177](https://github.com/icoretech/airbroke/commit/0e141777cecc5129f294b5e4e1560b2ea5a11fdc))
- **api/v3/notices/route.ts:** change import statement for prisma to use default import ([0e14177](https://github.com/icoretech/airbroke/commit/0e141777cecc5129f294b5e4e1560b2ea5a11fdc))
- **auth.ts:** update import statement for prisma from "./db" to "@/lib/db" ([930dbc0](https://github.com/icoretech/airbroke/commit/930dbc06717edbd2c44effdedb514441050e698a))
- **Background.tsx:** update fill attribute to use the simplified pattern id for better semantics ([fd0e6a5](https://github.com/icoretech/airbroke/commit/fd0e6a58fb26d81065aa936699e65f6907114264))
- **Breadcrumbs.tsx:** add Projects link to breadcrumbs for easier navigation ([f6e6797](https://github.com/icoretech/airbroke/commit/f6e6797e0cb6cab71d414ac273c275b9b209a507))
- **components/OccurrenceChartWrapper.tsx:** change import statement for prisma to use default import ([0e14177](https://github.com/icoretech/airbroke/commit/0e141777cecc5129f294b5e4e1560b2ea5a11fdc))
- **components/project/OccurrencesChartWrapper.tsx:** change import statement for prisma to use default import ([0e14177](https://github.com/icoretech/airbroke/commit/0e141777cecc5129f294b5e4e1560b2ea5a11fdc))
- **db.ts:** update PrismaClient initialization to conditionally log queries and warnings based on NODE_ENV environment variable ([7bd6e6d](https://github.com/icoretech/airbroke/commit/7bd6e6dc31cd6d6d499200171dc8b377768d9f04))
- **deps:** update dependency @headlessui/react to v1.7.16 ([#160](https://github.com/icoretech/airbroke/issues/160)) ([44d7fa7](https://github.com/icoretech/airbroke/commit/44d7fa76daf99bf9a8b46c0ff1bebccc8f9a7111))
- **deps:** update dependency @headlessui/react to v1.7.17 ([51f03cc](https://github.com/icoretech/airbroke/commit/51f03cc172667e3083c59a8f0a9ad1ae3b6f9957))
- **deps:** update dependency @headlessui/react to v1.7.18 ([7ac4966](https://github.com/icoretech/airbroke/commit/7ac4966814b4efff9345e37b81bb2fdf2ac47033))
- **deps:** update dependency @headlessui/react to v1.7.19 ([d3eaab3](https://github.com/icoretech/airbroke/commit/d3eaab3d53ec01bddecee6a0ebf946b3ba5fdc7f))
- **deps:** update dependency @tailwindcss/forms to v0.5.4 ([0dfd302](https://github.com/icoretech/airbroke/commit/0dfd302fba7a43a7662f103722d2d49b8a94face))
- **deps:** update dependency @tailwindcss/forms to v0.5.5 ([18ad385](https://github.com/icoretech/airbroke/commit/18ad38531df7fb7e3a78323aa7454ae9119d9a4d))
- **deps:** update dependency @tailwindcss/forms to v0.5.6 ([19bcae0](https://github.com/icoretech/airbroke/commit/19bcae047214e574a67053e2011f5adcf3f58633))
- **deps:** update dependency @tailwindcss/forms to v0.5.7 ([a1500e0](https://github.com/icoretech/airbroke/commit/a1500e03fdc30578781328cea90e236ea0bb353b))
- **deps:** update dependency ai to v2.1.18 ([#115](https://github.com/icoretech/airbroke/issues/115)) ([23af4ea](https://github.com/icoretech/airbroke/commit/23af4ea070d2ff3f1d0afb33d7857a900360efaa))
- **deps:** update dependency ai to v2.1.19 ([0ba5d9d](https://github.com/icoretech/airbroke/commit/0ba5d9d86829aac16aaa07bd3081c1bff9ffe170))
- **deps:** update dependency ai to v2.1.20 ([#123](https://github.com/icoretech/airbroke/issues/123)) ([6efd275](https://github.com/icoretech/airbroke/commit/6efd275746050c1eea0218816e9869acdc65a2e3))
- **deps:** update dependency ai to v2.1.21 ([7379260](https://github.com/icoretech/airbroke/commit/73792609aafab6c9ae8592fc8cfcc7a816d293b3))
- **deps:** update dependency ai to v2.1.22 ([#133](https://github.com/icoretech/airbroke/issues/133)) ([5032204](https://github.com/icoretech/airbroke/commit/5032204f7d58119822bd12c233d34c29816680cc))
- **deps:** update dependency ai to v2.1.25 ([03692c8](https://github.com/icoretech/airbroke/commit/03692c80ad18600ff5f9577864f89553ebd2ae02))
- **deps:** update dependency ai to v2.1.26 ([c036dd7](https://github.com/icoretech/airbroke/commit/c036dd7b8366c126a8305a933874697ab9183ecf))
- **deps:** update dependency ai to v2.1.27 ([#161](https://github.com/icoretech/airbroke/issues/161)) ([3521094](https://github.com/icoretech/airbroke/commit/352109495afbd6b3d512846541408f74c4e93165))
- **deps:** update dependency ai to v2.1.28 ([9879eea](https://github.com/icoretech/airbroke/commit/9879eea1b3a05399ce0dcc62487443ac59df54a4))
- **deps:** update dependency ai to v2.1.29 ([65d4f63](https://github.com/icoretech/airbroke/commit/65d4f637f7ae31e06976deaa6800b56646e73300))
- **deps:** update dependency ai to v2.1.31 ([e523954](https://github.com/icoretech/airbroke/commit/e52395416a219086670c3f3b2a38dbe9087fe04b))
- **deps:** update dependency ai to v2.1.32 ([5efda25](https://github.com/icoretech/airbroke/commit/5efda2583fc884e4b4dfcb19d47f17c7160cf341))
- **deps:** update dependency ai to v2.1.33 ([d9e258c](https://github.com/icoretech/airbroke/commit/d9e258cc7100835789b0784d1ea7d5d4598e7b81))
- **deps:** update dependency ai to v2.1.34 ([b5a4cce](https://github.com/icoretech/airbroke/commit/b5a4cce8385745588c108d4122cf86db0e3ee8b9))
- **deps:** update dependency ai to v2.2.10 ([a543fd9](https://github.com/icoretech/airbroke/commit/a543fd9002864ff0b4998a2d51f38ecf7b1fb3b6))
- **deps:** update dependency ai to v2.2.11 ([5bee61f](https://github.com/icoretech/airbroke/commit/5bee61f426162ab6d2c3e62960668d6ab12632ad))
- **deps:** update dependency ai to v2.2.12 ([be8fc98](https://github.com/icoretech/airbroke/commit/be8fc98e72c6b34e6695c7e9de1e2169514d6d92))
- **deps:** update dependency ai to v2.2.13 ([8756ab9](https://github.com/icoretech/airbroke/commit/8756ab91660c81326b123794ffb36fd23139ce08))
- **deps:** update dependency ai to v2.2.2 ([#221](https://github.com/icoretech/airbroke/issues/221)) ([ace664b](https://github.com/icoretech/airbroke/commit/ace664bfc2ab27e2a98b5f20ceb554c766193c89))
- **deps:** update dependency ai to v2.2.6 ([43e5f6b](https://github.com/icoretech/airbroke/commit/43e5f6b0c4053c41a160a1e80f978cdd4eeb82f4))
- **deps:** update dependency ai to v2.2.7 ([e08b410](https://github.com/icoretech/airbroke/commit/e08b4101ab080bf74cc58a2c9ff85a5c6123cb0d))
- **deps:** update dependency ai to v2.2.8 ([db0a1f2](https://github.com/icoretech/airbroke/commit/db0a1f223ad156798f58bca3b8bd82f930a86e8c))
- **deps:** update dependency ai to v2.2.9 ([dd9dca6](https://github.com/icoretech/airbroke/commit/dd9dca65bb253121ee2a3f28c288546272ea9dd5))
- **deps:** update dependency autoprefixer to v10.4.15 ([13a4c76](https://github.com/icoretech/airbroke/commit/13a4c766a9bb562f71e8ba9d1948cfbf39c0f57b))
- **deps:** update dependency autoprefixer to v10.4.16 ([0beba52](https://github.com/icoretech/airbroke/commit/0beba5258cb8a5cce4202852defb60da7cb31c48))
- **deps:** update dependency autoprefixer to v10.4.17 ([c67f870](https://github.com/icoretech/airbroke/commit/c67f8706a40a3fa5f24bbbf20bb5f4ab7d873f75))
- **deps:** update dependency autoprefixer to v10.4.18 ([a7639b7](https://github.com/icoretech/airbroke/commit/a7639b7aa4e2e3d321f951ac6118df0a3a702f07))
- **deps:** update dependency autoprefixer to v10.4.19 ([e960e6a](https://github.com/icoretech/airbroke/commit/e960e6a735f30330b2c4fcff80eaeeb08c9d3043))
- **deps:** update dependency chart.js to v4.3.1 ([3f190a5](https://github.com/icoretech/airbroke/commit/3f190a50a05f7650a8876a46527f2bddea130fc0))
- **deps:** update dependency chart.js to v4.3.2 ([#155](https://github.com/icoretech/airbroke/issues/155)) ([79070de](https://github.com/icoretech/airbroke/commit/79070de0755b43f68e5ccab2c691090ed82849d2))
- **deps:** update dependency chart.js to v4.3.3 ([e52e727](https://github.com/icoretech/airbroke/commit/e52e7275dabbd2acc277e4a87e39daf65a3158db))
- **deps:** update dependency chart.js to v4.4.0 ([4f408bf](https://github.com/icoretech/airbroke/commit/4f408bf704752cf5162b942349c90c75ad4ad85e))
- **deps:** update dependency chart.js to v4.4.1 ([8a59317](https://github.com/icoretech/airbroke/commit/8a5931797dbe249888486d16da7d17fd539ee961))
- **deps:** update dependency chart.js to v4.4.2 ([8e96a9a](https://github.com/icoretech/airbroke/commit/8e96a9ac04782c6b8d54f6588300df9856f5d1f5))
- **deps:** update dependency nanoid to v5 ([#279](https://github.com/icoretech/airbroke/issues/279)) ([ae5114e](https://github.com/icoretech/airbroke/commit/ae5114e13d13c1bd9af57558daed74d426614135))
- **deps:** update dependency nanoid to v5.0.2 ([aa1da64](https://github.com/icoretech/airbroke/commit/aa1da6489696f04fac982195997449a4d66d2a4b))
- **deps:** update dependency nanoid to v5.0.3 ([cecc1f8](https://github.com/icoretech/airbroke/commit/cecc1f860f85bb273b067d42703e3d678b0c82ae))
- **deps:** update dependency nanoid to v5.0.4 ([c9e18d8](https://github.com/icoretech/airbroke/commit/c9e18d80858799f594d0a26b1e4ffaa43342b50b))
- **deps:** update dependency nanoid to v5.0.5 ([1f9d184](https://github.com/icoretech/airbroke/commit/1f9d18443bbab47a2d2d54ed3d4c5764e6cb1031))
- **deps:** update dependency nanoid to v5.0.6 ([83e7642](https://github.com/icoretech/airbroke/commit/83e7642615b24c54f9895f04578eea350bab190f))
- **deps:** update dependency nanoid to v5.0.7 ([f46a2df](https://github.com/icoretech/airbroke/commit/f46a2dfd29812dffdb0e93f574b76f36eff96bee))
- **deps:** update dependency next-auth to v4.22.3 ([19c8961](https://github.com/icoretech/airbroke/commit/19c896102fa8ed216ed7891124674289982eefd3))
- **deps:** update dependency next-auth to v4.22.4 ([8988322](https://github.com/icoretech/airbroke/commit/898832213f47e85b3dabe4eb8ab22d7779859482))
- **deps:** update dependency next-auth to v4.22.5 ([#190](https://github.com/icoretech/airbroke/issues/190)) ([119be32](https://github.com/icoretech/airbroke/commit/119be32fc815756f6a5d76dee1d54a0a534209f7))
- **deps:** update dependency next-auth to v4.23.0 ([97bc9a8](https://github.com/icoretech/airbroke/commit/97bc9a8be748ce958a50c3488fbd2eff850c5b58))
- **deps:** update dependency next-auth to v4.23.1 ([bff1e15](https://github.com/icoretech/airbroke/commit/bff1e1506b6e245c87786f8a93ef083c856ac4af))
- **deps:** update dependency next-auth to v4.23.2 ([ad5bfc3](https://github.com/icoretech/airbroke/commit/ad5bfc304913c2fd9c2b9d2e4a08a38ddcfcea9c))
- **deps:** update dependency next-auth to v4.24.3 ([0f13ab7](https://github.com/icoretech/airbroke/commit/0f13ab77413085a466a5599d199fb7d0bb5480c7))
- **deps:** update dependency next-auth to v4.24.4 ([4f6830c](https://github.com/icoretech/airbroke/commit/4f6830c3bc77734898cf59566dffffe55cabce8a))
- **deps:** update dependency next-auth to v4.24.5 ([6dd9ca3](https://github.com/icoretech/airbroke/commit/6dd9ca370ac7aa657ac211050436dd8c2a7060d0))
- **deps:** update dependency next-auth to v4.24.6 ([4b0a13a](https://github.com/icoretech/airbroke/commit/4b0a13a7c235a3c5a685ddff910ba08ca6cc347e))
- **deps:** update dependency next-auth to v4.24.7 ([65471a3](https://github.com/icoretech/airbroke/commit/65471a343e66b6da492b61ea3cc757e61bac55ce))
- **deps:** update dependency octokit to v3.1.0 ([#157](https://github.com/icoretech/airbroke/issues/157)) ([1b5d24e](https://github.com/icoretech/airbroke/commit/1b5d24e2406d84b589ea0d7b5fc70db1b41d7eb7))
- **deps:** update dependency octokit to v3.1.1 ([c648309](https://github.com/icoretech/airbroke/commit/c648309215407643b2ac8b677ab2f51865fe9bb9))
- **deps:** update dependency octokit to v3.1.2 ([9b6d9a6](https://github.com/icoretech/airbroke/commit/9b6d9a6f15b8e4ddbcc88e3ef76eabacd8753778))
- **deps:** update dependency octokit to v3.2.0 ([089ffea](https://github.com/icoretech/airbroke/commit/089ffea860f75cab6d4ddc9091949bc800bfb64e))
- **deps:** update dependency openai-edge to v1.2.1 ([#140](https://github.com/icoretech/airbroke/issues/140)) ([919bc7a](https://github.com/icoretech/airbroke/commit/919bc7aeb756697d788027ceed1e363e4ebb72cd))
- **deps:** update dependency openai-edge to v1.2.2 ([#150](https://github.com/icoretech/airbroke/issues/150)) ([9b4bca3](https://github.com/icoretech/airbroke/commit/9b4bca395801624db551901b63d1aea95aa00036))
- **deps:** update dependency postcss to v8.4.25 ([4dacb8d](https://github.com/icoretech/airbroke/commit/4dacb8d15314f617c816f8d67b4c640a8291d8f6))
- **deps:** update dependency postcss to v8.4.26 ([#124](https://github.com/icoretech/airbroke/issues/124)) ([60dfa5c](https://github.com/icoretech/airbroke/commit/60dfa5cebc98b991ad20e1d0a508d14a97c09c04))
- **deps:** update dependency postcss to v8.4.28 ([#216](https://github.com/icoretech/airbroke/issues/216)) ([659e306](https://github.com/icoretech/airbroke/commit/659e30642b759ad7a4361972bf641baf90cb6548))
- **deps:** update dependency postcss to v8.4.29 ([eb86262](https://github.com/icoretech/airbroke/commit/eb86262c9f739874c2fa6399bdec30b47e27b73b))
- **deps:** update dependency postcss to v8.4.30 ([3000ca3](https://github.com/icoretech/airbroke/commit/3000ca34aadf9235d4844f928d9cd1cc5de694f9))
- **deps:** update dependency postcss to v8.4.31 ([c1a9676](https://github.com/icoretech/airbroke/commit/c1a9676957d2fe90c846b11ac1b6a3f92f112329))
- **deps:** update dependency postcss to v8.4.32 ([0b824f3](https://github.com/icoretech/airbroke/commit/0b824f3284b55c8dd7e3b6c4223ed945757763c5))
- **deps:** update dependency postcss to v8.4.33 ([2094c3a](https://github.com/icoretech/airbroke/commit/2094c3a7f0a8040e368b057298b6fcaff27d12ec))
- **deps:** update dependency postcss to v8.4.34 ([ccbe08a](https://github.com/icoretech/airbroke/commit/ccbe08a6f7a851e2c3a139bdc4646db0be631844))
- **deps:** update dependency postcss to v8.4.35 ([03a29ef](https://github.com/icoretech/airbroke/commit/03a29ef2b0bc3b9555d865bab89096fc5c68759a))
- **deps:** update dependency postcss to v8.4.38 ([adbd1a7](https://github.com/icoretech/airbroke/commit/adbd1a75a2ff3746563f9b6c568dc8a6a5da9e56))
- **deps:** update dependency prettier to v3 ([#98](https://github.com/icoretech/airbroke/issues/98)) ([7e31a4c](https://github.com/icoretech/airbroke/commit/7e31a4c9fa01c9cc3985289dae9e3fc522aecc79))
- **deps:** update dependency react-icons-ng to v4.9.1 ([bbf05e6](https://github.com/icoretech/airbroke/commit/bbf05e6a67135879f610cccfdd255f9142712c12))
- **deps:** update dependency sharp to v0.32.3 ([#111](https://github.com/icoretech/airbroke/issues/111)) ([6bb08df](https://github.com/icoretech/airbroke/commit/6bb08dfc24400ee4f5fc5b4f51afa63faf7c4b61))
- **deps:** update dependency sharp to v0.32.5 ([#217](https://github.com/icoretech/airbroke/issues/217)) ([8bf2a49](https://github.com/icoretech/airbroke/commit/8bf2a491d06f1053ff1764e9bda70277297a3d52))
- **deps:** update dependency sharp to v0.32.6 ([ffe1803](https://github.com/icoretech/airbroke/commit/ffe1803777d097ba36a796fd3110e478948fac34))
- **deps:** update dependency sharp to v0.33.0 ([7c4118e](https://github.com/icoretech/airbroke/commit/7c4118e27c9e2c8914d30157ab126e424afe6586))
- **deps:** update dependency sharp to v0.33.2 ([6b44cfd](https://github.com/icoretech/airbroke/commit/6b44cfd4c587bc93360459850132f9a76e01a760))
- **deps:** update dependency sharp to v0.33.3 ([e19c480](https://github.com/icoretech/airbroke/commit/e19c4805e8caf6f2602c592a8585193024c45e8e))
- **deps:** update dependency superjson to v1.13.1 ([#132](https://github.com/icoretech/airbroke/issues/132)) ([a823e8a](https://github.com/icoretech/airbroke/commit/a823e8a27bdeb5d96fd1b29da93e9f6abcad150a))
- **deps:** update dependency superjson to v1.13.3 ([2678fbc](https://github.com/icoretech/airbroke/commit/2678fbc4e50839bb4d6f2fd897d58ee215899577))
- **deps:** update dependency superjson to v2 ([#331](https://github.com/icoretech/airbroke/issues/331)) ([e0f7409](https://github.com/icoretech/airbroke/commit/e0f7409aa3345c113956a6667382d1cd43ec1d39))
- **deps:** update dependency tailwindcss to v3.3.3 ([#125](https://github.com/icoretech/airbroke/issues/125)) ([67569b0](https://github.com/icoretech/airbroke/commit/67569b0043f94238b37c9735fad62c97e01e531f))
- **deps:** update dependency tailwindcss to v3.3.4 ([d38d4d3](https://github.com/icoretech/airbroke/commit/d38d4d37f325e7b86fd540cbd627d7240c2299c5))
- **deps:** update dependency tailwindcss to v3.3.5 ([0904573](https://github.com/icoretech/airbroke/commit/09045737755651b3b642b2e9a175f5c299de378a))
- **deps:** update dependency tailwindcss to v3.3.6 ([600d060](https://github.com/icoretech/airbroke/commit/600d060f916d3e9e573297258363bfbf76139172))
- **deps:** update dependency tailwindcss to v3.4.1 ([e2bca53](https://github.com/icoretech/airbroke/commit/e2bca537282582fdf0b42ec394406bdeb97da2b2))
- **deps:** update dependency tailwindcss to v3.4.3 ([1fd9170](https://github.com/icoretech/airbroke/commit/1fd9170b6bf19e5a63469e69fb108fe4c5e65820))
- **deps:** update dependency typescript to v5.2.2 ([ec98439](https://github.com/icoretech/airbroke/commit/ec9843950f70a8685feeab80c3961ba46acc27fb))
- **deps:** update dependency typescript to v5.3.2 ([62e46a9](https://github.com/icoretech/airbroke/commit/62e46a98ed22ccb3273defa0cc3042fb591026f5))
- **deps:** update dependency typescript to v5.3.3 ([bdc7258](https://github.com/icoretech/airbroke/commit/bdc72581bc246c6e84d21cf8444e71f2a5b59311))
- **deps:** update dependency typescript to v5.4.2 ([c5af73d](https://github.com/icoretech/airbroke/commit/c5af73d690238b7dc88b1645a4d981e3e9eed6a0))
- **deps:** update dependency typescript to v5.4.4 ([c0da804](https://github.com/icoretech/airbroke/commit/c0da8044f8f7ba32ed33cb595784a496272a8977))
- **deps:** update dependency typescript to v5.4.5 ([55df06a](https://github.com/icoretech/airbroke/commit/55df06ac191f65591500dda725a56fb98ff54ca9))
- **deps:** update dependency zod to v3.22.0 ([3a8781a](https://github.com/icoretech/airbroke/commit/3a8781a057e1deef522f4566344da82d3e47afc1))
- **deps:** update dependency zod to v3.22.1 ([#218](https://github.com/icoretech/airbroke/issues/218)) ([5ddc22b](https://github.com/icoretech/airbroke/commit/5ddc22b471e4fc2012c1c025c1f6a717987d4b80))
- **deps:** update dependency zod to v3.22.2 ([#229](https://github.com/icoretech/airbroke/issues/229)) ([a043ea9](https://github.com/icoretech/airbroke/commit/a043ea90ea35a321d0dcef22711a8f34ece256cf))
- **deps:** update dependency zod to v3.22.3 ([99d1f11](https://github.com/icoretech/airbroke/commit/99d1f116328629feff6a202e06de3f4c0642e055))
- **deps:** update dependency zod to v3.22.4 ([09ab904](https://github.com/icoretech/airbroke/commit/09ab9040201d0b99118f4bfb3815fa4082311912))
- **deps:** update dependency zod to v3.22.5 ([3f8b765](https://github.com/icoretech/airbroke/commit/3f8b7658c03ad2d03c73e6bcbc12633fc7d45135))
- **deps:** update dependency zod-form-data to v2.0.2 ([9a59acf](https://github.com/icoretech/airbroke/commit/9a59acf245c7c945dd4a277862d9eaae28fc8bf2))
- **deps:** update prisma monorepo to v5.1.0 ([adb80ab](https://github.com/icoretech/airbroke/commit/adb80abecd34ac73f262a85e8ab0f8b80265bca6))
- **deps:** update prisma monorepo to v5.1.1 ([7e834ce](https://github.com/icoretech/airbroke/commit/7e834ce835516e54287fa0b7627d77251eec06ee))
- **deps:** update prisma monorepo to v5.10.2 ([b993453](https://github.com/icoretech/airbroke/commit/b99345385a7045228fcea1bad2999eb5efafca66))
- **deps:** update prisma monorepo to v5.11.0 ([3acb986](https://github.com/icoretech/airbroke/commit/3acb986512d2a6b6f1a89de2e006949e303882c5))
- **deps:** update prisma monorepo to v5.12.1 ([56bf49e](https://github.com/icoretech/airbroke/commit/56bf49ea9e929ca8f488fcb2ad917091abefdabb))
- **deps:** update prisma monorepo to v5.13.0 ([dfba5ae](https://github.com/icoretech/airbroke/commit/dfba5ae5d9e4e0558471f4e2ecf6af10ba3a2a04))
- **deps:** update prisma monorepo to v5.2.0 ([7a3d33d](https://github.com/icoretech/airbroke/commit/7a3d33dff439fede96f19b2b5340c176bce08dcb))
- **deps:** update prisma monorepo to v5.3.0 ([f039779](https://github.com/icoretech/airbroke/commit/f0397790a038bdf00d246ec2431c35c0c3a1c70d))
- **deps:** update prisma monorepo to v5.3.1 ([7f38fd1](https://github.com/icoretech/airbroke/commit/7f38fd18c74f5d51af2e409d120aa4cdc50fa2be))
- **deps:** update prisma monorepo to v5.4.1 ([259f1e5](https://github.com/icoretech/airbroke/commit/259f1e50771809115462a0597485bfe6ecfa24c9))
- **deps:** update prisma monorepo to v5.4.2 ([4830b79](https://github.com/icoretech/airbroke/commit/4830b799f1fd28b51611fd7a93f68d1c3959ac99))
- **deps:** update prisma monorepo to v5.5.0 ([d5918d2](https://github.com/icoretech/airbroke/commit/d5918d220545d3ae91bdc3080a3e6525969b681b))
- **deps:** update prisma monorepo to v5.5.2 ([11596a6](https://github.com/icoretech/airbroke/commit/11596a6c85cee4c265e3036cc1b306037c90ab08))
- **deps:** update prisma monorepo to v5.6.0 ([def53fc](https://github.com/icoretech/airbroke/commit/def53fc670d467e2c2dec2302044f2ae53633b74))
- **deps:** update prisma monorepo to v5.8.1 ([0db36cd](https://github.com/icoretech/airbroke/commit/0db36cd2a647d454c28c2cabddfc8469d7e5ffbd))
- **deps:** update prisma monorepo to v5.9.0 ([60ea80e](https://github.com/icoretech/airbroke/commit/60ea80e66341e68da0bbde40b60b407a78bf5130))
- **deps:** update prisma monorepo to v5.9.1 ([dbab0ec](https://github.com/icoretech/airbroke/commit/dbab0ecf230023d908a91e75ccc5591a7fa122e5))
- **Dockerfile:** update COPY commands to use --link flag ([00f957c](https://github.com/icoretech/airbroke/commit/00f957c094b071895efe1e0dd0af8a0a76f5d103))
- **Filter.tsx:** update z-index value in Filter component to prevent overlap with other elements ([1cb0fd9](https://github.com/icoretech/airbroke/commit/1cb0fd9697e91e870774b22bf70e80d35eca41bf))
- **Form.tsx:** change import statement for useRouter from 'next/navigation' to 'next/router' to fix import error ([71b819d](https://github.com/icoretech/airbroke/commit/71b819dc851200166c352c9ea611c02009f37fd5))
- **Form.tsx:** change import statement for useTransition from 'react' to 'react' to fix import error ([71b819d](https://github.com/icoretech/airbroke/commit/71b819dc851200166c352c9ea611c02009f37fd5))
- **Form.tsx:** resolves warning: Cannot specify a "name" prop for a button that specifies a function as a formAction ([9711a11](https://github.com/icoretech/airbroke/commit/9711a1157891a2b740ab3399c7cef6d8b36d850a))
- hide open sidebar button when not necessary ([64b8d49](https://github.com/icoretech/airbroke/commit/64b8d49a04c4e8965628f0b7caf0f806b8d3c645))
- increase max_connections to 23 in db service command in docker-compose.yml to avoid connection errors ([c2a9cd6](https://github.com/icoretech/airbroke/commit/c2a9cd69090c44f701963fcff46fbec5fb49a5c0))
- **lib/actions/occurrenceActions.ts:** change import statement for prisma to use default import ([0e14177](https://github.com/icoretech/airbroke/commit/0e141777cecc5129f294b5e4e1560b2ea5a11fdc))
- **lib/actions/projectActions.ts:** change import statement for prisma to use default import ([0e14177](https://github.com/icoretech/airbroke/commit/0e141777cecc5129f294b5e4e1560b2ea5a11fdc))
- **lib/processError.ts:** change import statement for prisma to use default import ([0e14177](https://github.com/icoretech/airbroke/commit/0e141777cecc5129f294b5e4e1560b2ea5a11fdc))
- **lib/queries/notices.ts:** change import statement for prisma to use default import ([0e14177](https://github.com/icoretech/airbroke/commit/0e141777cecc5129f294b5e4e1560b2ea5a11fdc))
- **lib/queries/occurrenceBookmarks.ts:** change import statement for prisma to use default import ([0e14177](https://github.com/icoretech/airbroke/commit/0e141777cecc5129f294b5e4e1560b2ea5a11fdc))
- **lib/queries/occurrences.ts:** change import statement for prisma to use default import ([0e14177](https://github.com/icoretech/airbroke/commit/0e141777cecc5129f294b5e4e1560b2ea5a11fdc))
- **lib/queries/projects.ts:** change import statement for prisma to use default import ([0e14177](https://github.com/icoretech/airbroke/commit/0e141777cecc5129f294b5e4e1560b2ea5a11fdc))
- **middleware.ts:** update the matcher regular expression to exclude the _vercel directory from being matched ([e8cbcaa](https://github.com/icoretech/airbroke/commit/e8cbcaab00355e11eccedc8179d52a6450a99cbb))
- **OccurrenceChartWrapper.tsx:** update the `OccurrencesChartWrapper` components to generate a complete list of hourly intervals for the past 14 days and fill in the occurrence counts. If there were no occurrences for a certain hour, it now displays zero on the chart, rather than skipping that hour ([0b42ae2](https://github.com/icoretech/airbroke/commit/0b42ae21c34a383c6b8e77083657072330a324bd))
- **occurrences.ts:** unlimited data can crash prisma, default to 100 for now ([9d25777](https://github.com/icoretech/airbroke/commit/9d25777b8d20b4db4b289c0a45271c1fc7ddbae4))
- **package.json:** update ai package version to 2.2.1 for compatibility and bug fixes ([e68163c](https://github.com/icoretech/airbroke/commit/e68163cd0e10826c71f7002a1f1b972dcac5c127))
- **page.tsx:** reorganize JSX structure for better readability and maintainability ([f6e6797](https://github.com/icoretech/airbroke/commit/f6e6797e0cb6cab71d414ac273c275b9b209a507))
- **processError:** auto reinstate an occurrence when it is processed again ([b6ce009](https://github.com/icoretech/airbroke/commit/b6ce009bbba92277cf0384512202762e8b51194f))
- **project:** display 'Not set' for repository URL and main branch if they are not set ([c528e80](https://github.com/icoretech/airbroke/commit/c528e806a7577ee39db2f2f07ed478e072fb5f0d))
- **projects/page.tsx:** change import statement for prisma to use default import ([0e14177](https://github.com/icoretech/airbroke/commit/0e141777cecc5129f294b5e4e1560b2ea5a11fdc))
- **route.ts:** change the URL in the responseJSON to remove "/notices" from the URL ([e9f4ec6](https://github.com/icoretech/airbroke/commit/e9f4ec693306789afbde04dbec4eb35a33b862b2))
- **route.ts:** include CORS headers in error responses to allow cross-origin requests ([08f997d](https://github.com/icoretech/airbroke/commit/08f997d25175ff32406253e25bb0a7cde8ba63d5))
- **route.ts:** include CORS headers in successful responses to allow cross-origin requests ([08f997d](https://github.com/icoretech/airbroke/commit/08f997d25175ff32406253e25bb0a7cde8ba63d5))
- **route.ts:** remove unused code related to notice data ([a3a695f](https://github.com/icoretech/airbroke/commit/a3a695fa82a8f81a008bf5a9caf83375ec79ecbd))
- **route.ts:** simplify error response message when user is not logged in ([a3a695f](https://github.com/icoretech/airbroke/commit/a3a695fa82a8f81a008bf5a9caf83375ec79ecbd))
- **route.ts:** update import statement for OpenAI library to use the correct package name ([e68163c](https://github.com/icoretech/airbroke/commit/e68163cd0e10826c71f7002a1f1b972dcac5c127))
- **route.ts:** update method name for creating chat completions from createChatCompletion to chat.completions.create ([e68163c](https://github.com/icoretech/airbroke/commit/e68163cd0e10826c71f7002a1f1b972dcac5c127))
- **SidebarButtons.tsx:** update styling and icon for SidebarOpenButton ([f6e6797](https://github.com/icoretech/airbroke/commit/f6e6797e0cb6cab71d414ac273c275b9b209a507))
- **SidebarMobile.tsx:** use tailwind class ([d9df921](https://github.com/icoretech/airbroke/commit/d9df921a39b7d85c2b0841eb8c57a55b927b07ee))
- **testSetup.ts:** change import statement for prisma to use default import ([0e14177](https://github.com/icoretech/airbroke/commit/0e141777cecc5129f294b5e4e1560b2ea5a11fdc))

## [1.1.54](https://github.com/icoretech/airbroke/compare/v1.1.53...v1.1.54) (2024-04-29)

### Bug Fixes

- **deps:** update dependency superjson to v2 ([#331](https://github.com/icoretech/airbroke/issues/331)) ([e0f7409](https://github.com/icoretech/airbroke/commit/e0f7409aa3345c113956a6667382d1cd43ec1d39))
- **deps:** update prisma monorepo to v5.13.0 ([dfba5ae](https://github.com/icoretech/airbroke/commit/dfba5ae5d9e4e0558471f4e2ecf6af10ba3a2a04))

## [1.1.53](https://github.com/icoretech/airbroke/compare/v1.1.52...v1.1.53) (2024-04-19)

### Bug Fixes

- **deps:** update dependency @headlessui/react to v1.7.19 ([d3eaab3](https://github.com/icoretech/airbroke/commit/d3eaab3d53ec01bddecee6a0ebf946b3ba5fdc7f))
- **deps:** update dependency autoprefixer to v10.4.18 ([a7639b7](https://github.com/icoretech/airbroke/commit/a7639b7aa4e2e3d321f951ac6118df0a3a702f07))
- **deps:** update dependency autoprefixer to v10.4.19 ([e960e6a](https://github.com/icoretech/airbroke/commit/e960e6a735f30330b2c4fcff80eaeeb08c9d3043))
- **deps:** update dependency chart.js to v4.4.2 ([8e96a9a](https://github.com/icoretech/airbroke/commit/8e96a9ac04782c6b8d54f6588300df9856f5d1f5))
- **deps:** update dependency nanoid to v5.0.6 ([83e7642](https://github.com/icoretech/airbroke/commit/83e7642615b24c54f9895f04578eea350bab190f))
- **deps:** update dependency nanoid to v5.0.7 ([f46a2df](https://github.com/icoretech/airbroke/commit/f46a2dfd29812dffdb0e93f574b76f36eff96bee))
- **deps:** update dependency next-auth to v4.24.6 ([4b0a13a](https://github.com/icoretech/airbroke/commit/4b0a13a7c235a3c5a685ddff910ba08ca6cc347e))
- **deps:** update dependency next-auth to v4.24.7 ([65471a3](https://github.com/icoretech/airbroke/commit/65471a343e66b6da492b61ea3cc757e61bac55ce))
- **deps:** update dependency octokit to v3.2.0 ([089ffea](https://github.com/icoretech/airbroke/commit/089ffea860f75cab6d4ddc9091949bc800bfb64e))
- **deps:** update dependency postcss to v8.4.38 ([adbd1a7](https://github.com/icoretech/airbroke/commit/adbd1a75a2ff3746563f9b6c568dc8a6a5da9e56))
- **deps:** update dependency sharp to v0.33.3 ([e19c480](https://github.com/icoretech/airbroke/commit/e19c4805e8caf6f2602c592a8585193024c45e8e))
- **deps:** update dependency tailwindcss to v3.4.3 ([1fd9170](https://github.com/icoretech/airbroke/commit/1fd9170b6bf19e5a63469e69fb108fe4c5e65820))
- **deps:** update dependency typescript to v5.4.2 ([c5af73d](https://github.com/icoretech/airbroke/commit/c5af73d690238b7dc88b1645a4d981e3e9eed6a0))
- **deps:** update dependency typescript to v5.4.4 ([c0da804](https://github.com/icoretech/airbroke/commit/c0da8044f8f7ba32ed33cb595784a496272a8977))
- **deps:** update dependency typescript to v5.4.5 ([55df06a](https://github.com/icoretech/airbroke/commit/55df06ac191f65591500dda725a56fb98ff54ca9))
- **deps:** update dependency zod to v3.22.5 ([3f8b765](https://github.com/icoretech/airbroke/commit/3f8b7658c03ad2d03c73e6bcbc12633fc7d45135))
- **deps:** update prisma monorepo to v5.10.2 ([b993453](https://github.com/icoretech/airbroke/commit/b99345385a7045228fcea1bad2999eb5efafca66))
- **deps:** update prisma monorepo to v5.11.0 ([3acb986](https://github.com/icoretech/airbroke/commit/3acb986512d2a6b6f1a89de2e006949e303882c5))
- **deps:** update prisma monorepo to v5.12.1 ([56bf49e](https://github.com/icoretech/airbroke/commit/56bf49ea9e929ca8f488fcb2ad917091abefdabb))

## [1.1.52](https://github.com/icoretech/airbroke/compare/v1.1.51...v1.1.52) (2024-02-12)

### Bug Fixes

- **deps:** update dependency @headlessui/react to v1.7.18 ([7ac4966](https://github.com/icoretech/airbroke/commit/7ac4966814b4efff9345e37b81bb2fdf2ac47033))
- **deps:** update dependency @tailwindcss/forms to v0.5.7 ([a1500e0](https://github.com/icoretech/airbroke/commit/a1500e03fdc30578781328cea90e236ea0bb353b))
- **deps:** update dependency autoprefixer to v10.4.17 ([c67f870](https://github.com/icoretech/airbroke/commit/c67f8706a40a3fa5f24bbbf20bb5f4ab7d873f75))
- **deps:** update dependency chart.js to v4.4.1 ([8a59317](https://github.com/icoretech/airbroke/commit/8a5931797dbe249888486d16da7d17fd539ee961))
- **deps:** update dependency nanoid to v5.0.2 ([aa1da64](https://github.com/icoretech/airbroke/commit/aa1da6489696f04fac982195997449a4d66d2a4b))
- **deps:** update dependency nanoid to v5.0.3 ([cecc1f8](https://github.com/icoretech/airbroke/commit/cecc1f860f85bb273b067d42703e3d678b0c82ae))
- **deps:** update dependency nanoid to v5.0.4 ([c9e18d8](https://github.com/icoretech/airbroke/commit/c9e18d80858799f594d0a26b1e4ffaa43342b50b))
- **deps:** update dependency nanoid to v5.0.5 ([1f9d184](https://github.com/icoretech/airbroke/commit/1f9d18443bbab47a2d2d54ed3d4c5764e6cb1031))
- **deps:** update dependency next-auth to v4.23.2 ([ad5bfc3](https://github.com/icoretech/airbroke/commit/ad5bfc304913c2fd9c2b9d2e4a08a38ddcfcea9c))
- **deps:** update dependency next-auth to v4.24.3 ([0f13ab7](https://github.com/icoretech/airbroke/commit/0f13ab77413085a466a5599d199fb7d0bb5480c7))
- **deps:** update dependency next-auth to v4.24.4 ([4f6830c](https://github.com/icoretech/airbroke/commit/4f6830c3bc77734898cf59566dffffe55cabce8a))
- **deps:** update dependency next-auth to v4.24.5 ([6dd9ca3](https://github.com/icoretech/airbroke/commit/6dd9ca370ac7aa657ac211050436dd8c2a7060d0))
- **deps:** update dependency octokit to v3.1.1 ([c648309](https://github.com/icoretech/airbroke/commit/c648309215407643b2ac8b677ab2f51865fe9bb9))
- **deps:** update dependency octokit to v3.1.2 ([9b6d9a6](https://github.com/icoretech/airbroke/commit/9b6d9a6f15b8e4ddbcc88e3ef76eabacd8753778))
- **deps:** update dependency postcss to v8.4.31 ([c1a9676](https://github.com/icoretech/airbroke/commit/c1a9676957d2fe90c846b11ac1b6a3f92f112329))
- **deps:** update dependency postcss to v8.4.32 ([0b824f3](https://github.com/icoretech/airbroke/commit/0b824f3284b55c8dd7e3b6c4223ed945757763c5))
- **deps:** update dependency postcss to v8.4.33 ([2094c3a](https://github.com/icoretech/airbroke/commit/2094c3a7f0a8040e368b057298b6fcaff27d12ec))
- **deps:** update dependency postcss to v8.4.34 ([ccbe08a](https://github.com/icoretech/airbroke/commit/ccbe08a6f7a851e2c3a139bdc4646db0be631844))
- **deps:** update dependency postcss to v8.4.35 ([03a29ef](https://github.com/icoretech/airbroke/commit/03a29ef2b0bc3b9555d865bab89096fc5c68759a))
- **deps:** update dependency sharp to v0.33.0 ([7c4118e](https://github.com/icoretech/airbroke/commit/7c4118e27c9e2c8914d30157ab126e424afe6586))
- **deps:** update dependency sharp to v0.33.2 ([6b44cfd](https://github.com/icoretech/airbroke/commit/6b44cfd4c587bc93360459850132f9a76e01a760))
- **deps:** update dependency superjson to v1.13.3 ([2678fbc](https://github.com/icoretech/airbroke/commit/2678fbc4e50839bb4d6f2fd897d58ee215899577))
- **deps:** update dependency tailwindcss to v3.3.4 ([d38d4d3](https://github.com/icoretech/airbroke/commit/d38d4d37f325e7b86fd540cbd627d7240c2299c5))
- **deps:** update dependency tailwindcss to v3.3.5 ([0904573](https://github.com/icoretech/airbroke/commit/09045737755651b3b642b2e9a175f5c299de378a))
- **deps:** update dependency tailwindcss to v3.3.6 ([600d060](https://github.com/icoretech/airbroke/commit/600d060f916d3e9e573297258363bfbf76139172))
- **deps:** update dependency tailwindcss to v3.4.1 ([e2bca53](https://github.com/icoretech/airbroke/commit/e2bca537282582fdf0b42ec394406bdeb97da2b2))
- **deps:** update dependency typescript to v5.3.2 ([62e46a9](https://github.com/icoretech/airbroke/commit/62e46a98ed22ccb3273defa0cc3042fb591026f5))
- **deps:** update dependency typescript to v5.3.3 ([bdc7258](https://github.com/icoretech/airbroke/commit/bdc72581bc246c6e84d21cf8444e71f2a5b59311))
- **deps:** update dependency zod to v3.22.3 ([99d1f11](https://github.com/icoretech/airbroke/commit/99d1f116328629feff6a202e06de3f4c0642e055))
- **deps:** update dependency zod to v3.22.4 ([09ab904](https://github.com/icoretech/airbroke/commit/09ab9040201d0b99118f4bfb3815fa4082311912))
- **deps:** update dependency zod-form-data to v2.0.2 ([9a59acf](https://github.com/icoretech/airbroke/commit/9a59acf245c7c945dd4a277862d9eaae28fc8bf2))
- **deps:** update prisma monorepo to v5.4.1 ([259f1e5](https://github.com/icoretech/airbroke/commit/259f1e50771809115462a0597485bfe6ecfa24c9))
- **deps:** update prisma monorepo to v5.4.2 ([4830b79](https://github.com/icoretech/airbroke/commit/4830b799f1fd28b51611fd7a93f68d1c3959ac99))
- **deps:** update prisma monorepo to v5.5.0 ([d5918d2](https://github.com/icoretech/airbroke/commit/d5918d220545d3ae91bdc3080a3e6525969b681b))
- **deps:** update prisma monorepo to v5.5.2 ([11596a6](https://github.com/icoretech/airbroke/commit/11596a6c85cee4c265e3036cc1b306037c90ab08))
- **deps:** update prisma monorepo to v5.6.0 ([def53fc](https://github.com/icoretech/airbroke/commit/def53fc670d467e2c2dec2302044f2ae53633b74))
- **deps:** update prisma monorepo to v5.8.1 ([0db36cd](https://github.com/icoretech/airbroke/commit/0db36cd2a647d454c28c2cabddfc8469d7e5ffbd))
- **deps:** update prisma monorepo to v5.9.0 ([60ea80e](https://github.com/icoretech/airbroke/commit/60ea80e66341e68da0bbde40b60b407a78bf5130))
- **deps:** update prisma monorepo to v5.9.1 ([dbab0ec](https://github.com/icoretech/airbroke/commit/dbab0ecf230023d908a91e75ccc5591a7fa122e5))

## [1.1.51](https://github.com/icoretech/airbroke/compare/v1.1.50...v1.1.51) (2023-09-23)

### Bug Fixes

- **deps:** update dependency ai to v2.2.12 ([be8fc98](https://github.com/icoretech/airbroke/commit/be8fc98e72c6b34e6695c7e9de1e2169514d6d92))
- **deps:** update dependency ai to v2.2.13 ([8756ab9](https://github.com/icoretech/airbroke/commit/8756ab91660c81326b123794ffb36fd23139ce08))
- **deps:** update dependency autoprefixer to v10.4.16 ([0beba52](https://github.com/icoretech/airbroke/commit/0beba5258cb8a5cce4202852defb60da7cb31c48))
- **deps:** update dependency nanoid to v5 ([#279](https://github.com/icoretech/airbroke/issues/279)) ([ae5114e](https://github.com/icoretech/airbroke/commit/ae5114e13d13c1bd9af57558daed74d426614135))
- **deps:** update dependency postcss to v8.4.30 ([3000ca3](https://github.com/icoretech/airbroke/commit/3000ca34aadf9235d4844f928d9cd1cc5de694f9))
- **deps:** update dependency sharp to v0.32.6 ([ffe1803](https://github.com/icoretech/airbroke/commit/ffe1803777d097ba36a796fd3110e478948fac34))
- **deps:** update prisma monorepo to v5.3.0 ([f039779](https://github.com/icoretech/airbroke/commit/f0397790a038bdf00d246ec2431c35c0c3a1c70d))
- **deps:** update prisma monorepo to v5.3.1 ([7f38fd1](https://github.com/icoretech/airbroke/commit/7f38fd18c74f5d51af2e409d120aa4cdc50fa2be))

## [1.1.50](https://github.com/icoretech/airbroke/compare/v1.1.49...v1.1.50) (2023-09-04)

### Bug Fixes

- **deps:** update dependency @tailwindcss/forms to v0.5.5 ([18ad385](https://github.com/icoretech/airbroke/commit/18ad38531df7fb7e3a78323aa7454ae9119d9a4d))
- **deps:** update dependency @tailwindcss/forms to v0.5.6 ([19bcae0](https://github.com/icoretech/airbroke/commit/19bcae047214e574a67053e2011f5adcf3f58633))
- **deps:** update dependency ai to v2.2.10 ([a543fd9](https://github.com/icoretech/airbroke/commit/a543fd9002864ff0b4998a2d51f38ecf7b1fb3b6))
- **deps:** update dependency ai to v2.2.11 ([5bee61f](https://github.com/icoretech/airbroke/commit/5bee61f426162ab6d2c3e62960668d6ab12632ad))
- **deps:** update dependency ai to v2.2.7 ([e08b410](https://github.com/icoretech/airbroke/commit/e08b4101ab080bf74cc58a2c9ff85a5c6123cb0d))
- **deps:** update dependency ai to v2.2.8 ([db0a1f2](https://github.com/icoretech/airbroke/commit/db0a1f223ad156798f58bca3b8bd82f930a86e8c))
- **deps:** update dependency ai to v2.2.9 ([dd9dca6](https://github.com/icoretech/airbroke/commit/dd9dca65bb253121ee2a3f28c288546272ea9dd5))
- **deps:** update dependency chart.js to v4.4.0 ([4f408bf](https://github.com/icoretech/airbroke/commit/4f408bf704752cf5162b942349c90c75ad4ad85e))
- **deps:** update dependency postcss to v8.4.29 ([eb86262](https://github.com/icoretech/airbroke/commit/eb86262c9f739874c2fa6399bdec30b47e27b73b))
- **deps:** update dependency typescript to v5.2.2 ([ec98439](https://github.com/icoretech/airbroke/commit/ec9843950f70a8685feeab80c3961ba46acc27fb))
- **deps:** update prisma monorepo to v5.2.0 ([7a3d33d](https://github.com/icoretech/airbroke/commit/7a3d33dff439fede96f19b2b5340c176bce08dcb))

## [1.1.49](https://github.com/icoretech/airbroke/compare/v1.1.48...v1.1.49) (2023-08-19)

### Bug Fixes

- **Background.tsx:** update fill attribute to use the simplified pattern id for better semantics ([fd0e6a5](https://github.com/icoretech/airbroke/commit/fd0e6a58fb26d81065aa936699e65f6907114264))

## [1.1.48](https://github.com/icoretech/airbroke/compare/v1.1.47...v1.1.48) (2023-08-19)

### Bug Fixes

- **deps:** update dependency @headlessui/react to v1.7.17 ([51f03cc](https://github.com/icoretech/airbroke/commit/51f03cc172667e3083c59a8f0a9ad1ae3b6f9957))
- **deps:** update dependency ai to v2.2.2 ([#221](https://github.com/icoretech/airbroke/issues/221)) ([ace664b](https://github.com/icoretech/airbroke/commit/ace664bfc2ab27e2a98b5f20ceb554c766193c89))
- **deps:** update dependency ai to v2.2.6 ([43e5f6b](https://github.com/icoretech/airbroke/commit/43e5f6b0c4053c41a160a1e80f978cdd4eeb82f4))
- **deps:** update dependency zod to v3.22.2 ([#229](https://github.com/icoretech/airbroke/issues/229)) ([a043ea9](https://github.com/icoretech/airbroke/commit/a043ea90ea35a321d0dcef22711a8f34ece256cf))

## [1.1.47](https://github.com/icoretech/airbroke/compare/v1.1.46...v1.1.47) (2023-08-17)

### Features

- **route.ts:** update OpenAI initialization to use the new OpenAI constructor and include organization parameter if available ([e68163c](https://github.com/icoretech/airbroke/commit/e68163cd0e10826c71f7002a1f1b972dcac5c127))


### Bug Fixes

- **Breadcrumbs.tsx:** add Projects link to breadcrumbs for easier navigation ([f6e6797](https://github.com/icoretech/airbroke/commit/f6e6797e0cb6cab71d414ac273c275b9b209a507))
- **deps:** update dependency ai to v2.1.34 ([b5a4cce](https://github.com/icoretech/airbroke/commit/b5a4cce8385745588c108d4122cf86db0e3ee8b9))
- **deps:** update dependency next-auth to v4.23.1 ([bff1e15](https://github.com/icoretech/airbroke/commit/bff1e1506b6e245c87786f8a93ef083c856ac4af))
- **deps:** update dependency postcss to v8.4.28 ([#216](https://github.com/icoretech/airbroke/issues/216)) ([659e306](https://github.com/icoretech/airbroke/commit/659e30642b759ad7a4361972bf641baf90cb6548))
- **deps:** update dependency sharp to v0.32.5 ([#217](https://github.com/icoretech/airbroke/issues/217)) ([8bf2a49](https://github.com/icoretech/airbroke/commit/8bf2a491d06f1053ff1764e9bda70277297a3d52))
- **deps:** update dependency zod to v3.22.0 ([3a8781a](https://github.com/icoretech/airbroke/commit/3a8781a057e1deef522f4566344da82d3e47afc1))
- **deps:** update dependency zod to v3.22.1 ([#218](https://github.com/icoretech/airbroke/issues/218)) ([5ddc22b](https://github.com/icoretech/airbroke/commit/5ddc22b471e4fc2012c1c025c1f6a717987d4b80))
- **package.json:** update ai package version to 2.2.1 for compatibility and bug fixes ([e68163c](https://github.com/icoretech/airbroke/commit/e68163cd0e10826c71f7002a1f1b972dcac5c127))
- **page.tsx:** reorganize JSX structure for better readability and maintainability ([f6e6797](https://github.com/icoretech/airbroke/commit/f6e6797e0cb6cab71d414ac273c275b9b209a507))
- **route.ts:** update import statement for OpenAI library to use the correct package name ([e68163c](https://github.com/icoretech/airbroke/commit/e68163cd0e10826c71f7002a1f1b972dcac5c127))
- **route.ts:** update method name for creating chat completions from createChatCompletion to chat.completions.create ([e68163c](https://github.com/icoretech/airbroke/commit/e68163cd0e10826c71f7002a1f1b972dcac5c127))
- **SidebarButtons.tsx:** update styling and icon for SidebarOpenButton ([f6e6797](https://github.com/icoretech/airbroke/commit/f6e6797e0cb6cab71d414ac273c275b9b209a507))

## [1.1.46](https://github.com/icoretech/airbroke/compare/v1.1.45...v1.1.46) (2023-08-14)

### Features

- **package.json:** add 'npm-check-updates' as a new dev dependency to manage package updates ([486043d](https://github.com/icoretech/airbroke/commit/486043d6e17d7ce5c75ab307c91e56ebbdb28d8e))


### Bug Fixes

- **deps:** update dependency ai to v2.1.33 ([d9e258c](https://github.com/icoretech/airbroke/commit/d9e258cc7100835789b0784d1ea7d5d4598e7b81))
- **deps:** update dependency autoprefixer to v10.4.15 ([13a4c76](https://github.com/icoretech/airbroke/commit/13a4c766a9bb562f71e8ba9d1948cfbf39c0f57b))
- **deps:** update dependency next-auth to v4.23.0 ([97bc9a8](https://github.com/icoretech/airbroke/commit/97bc9a8be748ce958a50c3488fbd2eff850c5b58))
- **deps:** update dependency react-icons-ng to v4.9.1 ([bbf05e6](https://github.com/icoretech/airbroke/commit/bbf05e6a67135879f610cccfdd255f9142712c12))
- **SidebarMobile.tsx:** use tailwind class ([d9df921](https://github.com/icoretech/airbroke/commit/d9df921a39b7d85c2b0841eb8c57a55b927b07ee))

## [1.1.45](https://github.com/icoretech/airbroke/compare/v1.1.44...v1.1.45) (2023-08-11)

### Features

- enhance transitions for mobile sidebar ([85f483a](https://github.com/icoretech/airbroke/commit/85f483a38ca19bf81daea2fedd57005c709ee6db))
- **sidebar:** Implement hybrid approach for "Bookmarks" link active state ([70c1c62](https://github.com/icoretech/airbroke/commit/70c1c626d43092f6804cfbc6a04c4fc06af1e65b))


### Bug Fixes

- **ActionsMenu.tsx:** update z-index value in ProjectActionsMenu component to prevent overlap with other elements ([e4d9d5f](https://github.com/icoretech/airbroke/commit/e4d9d5fa0909671f8b38d997d4dbef933c272fd0))
- **deps:** update dependency next-auth to v4.22.5 ([#190](https://github.com/icoretech/airbroke/issues/190)) ([119be32](https://github.com/icoretech/airbroke/commit/119be32fc815756f6a5d76dee1d54a0a534209f7))
- **Filter.tsx:** update z-index value in Filter component to prevent overlap with other elements ([1cb0fd9](https://github.com/icoretech/airbroke/commit/1cb0fd9697e91e870774b22bf70e80d35eca41bf))

## [1.1.44](https://github.com/icoretech/airbroke/compare/v1.1.43...v1.1.44) (2023-08-07)

### Features

- **.env.dist:** update AIRBROKE_CORS_ORIGINS value to use a more generic domain name for the example browser app deployment ([36b0050](https://github.com/icoretech/airbroke/commit/36b0050bd238a3b17b912b3e9e6714dc061b7c5b))

## [1.1.43](https://github.com/icoretech/airbroke/compare/v1.1.42...v1.1.43) (2023-08-07)

### Bug Fixes

- **deps:** update dependency ai to v2.1.32 ([5efda25](https://github.com/icoretech/airbroke/commit/5efda2583fc884e4b4dfcb19d47f17c7160cf341))
- **deps:** update dependency chart.js to v4.3.3 ([e52e727](https://github.com/icoretech/airbroke/commit/e52e7275dabbd2acc277e4a87e39daf65a3158db))
- **deps:** update dependency next-auth to v4.22.4 ([8988322](https://github.com/icoretech/airbroke/commit/898832213f47e85b3dabe4eb8ab22d7779859482))
- **deps:** update prisma monorepo to v5.1.1 ([7e834ce](https://github.com/icoretech/airbroke/commit/7e834ce835516e54287fa0b7627d77251eec06ee))

## [1.1.42](https://github.com/icoretech/airbroke/compare/v1.1.41...v1.1.42) (2023-08-02)

### Bug Fixes

- **deps:** update dependency ai to v2.1.29 ([65d4f63](https://github.com/icoretech/airbroke/commit/65d4f637f7ae31e06976deaa6800b56646e73300))
- **deps:** update dependency ai to v2.1.31 ([e523954](https://github.com/icoretech/airbroke/commit/e52395416a219086670c3f3b2a38dbe9087fe04b))
- **deps:** update prisma monorepo to v5.1.0 ([adb80ab](https://github.com/icoretech/airbroke/commit/adb80abecd34ac73f262a85e8ab0f8b80265bca6))

## [1.1.41](https://github.com/icoretech/airbroke/compare/v1.1.40...v1.1.41) (2023-07-31)

### Features

- **next.config.js:** add logging configuration based on AIRBROKE_LOG_LEVEL environment variable to enable verbose logging if set to 'verbose' ([264015c](https://github.com/icoretech/airbroke/commit/264015c8b6c3df355696fe1fdc93a439f8d3728e))
- **route.ts:** update default OpenAI engine model from 'gpt-4' to 'gpt-3.5-turbo' if nothing is set ([07d4f9f](https://github.com/icoretech/airbroke/commit/07d4f9fa301227cd734dcf1fc5e5b580b739d739))


### Bug Fixes

- **deps:** update dependency @headlessui/react to v1.7.16 ([#160](https://github.com/icoretech/airbroke/issues/160)) ([44d7fa7](https://github.com/icoretech/airbroke/commit/44d7fa76daf99bf9a8b46c0ff1bebccc8f9a7111))
- **deps:** update dependency ai to v2.1.27 ([#161](https://github.com/icoretech/airbroke/issues/161)) ([3521094](https://github.com/icoretech/airbroke/commit/352109495afbd6b3d512846541408f74c4e93165))
- **deps:** update dependency ai to v2.1.28 ([9879eea](https://github.com/icoretech/airbroke/commit/9879eea1b3a05399ce0dcc62487443ac59df54a4))

## [1.1.40](https://github.com/icoretech/airbroke/compare/v1.1.39...v1.1.40) (2023-07-27)

### Features

- **not-found.tsx:** add NotFound component, this might allow next.js to skip a whole renderer process at runtime, because at the moment the 404 page is recognized as a pages app ([98a2a1c](https://github.com/icoretech/airbroke/commit/98a2a1c04187222482ec741ebcea0d290176cf00))


### Bug Fixes

- **deps:** update dependency ai to v2.1.25 ([03692c8](https://github.com/icoretech/airbroke/commit/03692c80ad18600ff5f9577864f89553ebd2ae02))
- **deps:** update dependency ai to v2.1.26 ([c036dd7](https://github.com/icoretech/airbroke/commit/c036dd7b8366c126a8305a933874697ab9183ecf))
- **deps:** update dependency chart.js to v4.3.1 ([3f190a5](https://github.com/icoretech/airbroke/commit/3f190a50a05f7650a8876a46527f2bddea130fc0))
- **deps:** update dependency chart.js to v4.3.2 ([#155](https://github.com/icoretech/airbroke/issues/155)) ([79070de](https://github.com/icoretech/airbroke/commit/79070de0755b43f68e5ccab2c691090ed82849d2))
- **deps:** update dependency octokit to v3.1.0 ([#157](https://github.com/icoretech/airbroke/issues/157)) ([1b5d24e](https://github.com/icoretech/airbroke/commit/1b5d24e2406d84b589ea0d7b5fc70db1b41d7eb7))
- **deps:** update dependency openai-edge to v1.2.2 ([#150](https://github.com/icoretech/airbroke/issues/150)) ([9b4bca3](https://github.com/icoretech/airbroke/commit/9b4bca395801624db551901b63d1aea95aa00036))

## [1.1.39](https://github.com/icoretech/airbroke/compare/v1.1.38...v1.1.39) (2023-07-21)

### Bug Fixes

- **deps:** update dependency openai-edge to v1.2.1 ([#140](https://github.com/icoretech/airbroke/issues/140)) ([919bc7a](https://github.com/icoretech/airbroke/commit/919bc7aeb756697d788027ceed1e363e4ebb72cd))

## [1.1.38](https://github.com/icoretech/airbroke/compare/v1.1.37...v1.1.38) (2023-07-20)

### Features

- **db.ts:** add support for excluding logging when running in a testing environment by checking the value of TESTING environment variable ([6123d12](https://github.com/icoretech/airbroke/commit/6123d12f3891199bd429792b9626e5bbf9299c50))


### Bug Fixes

- **Dockerfile:** update COPY commands to use --link flag ([00f957c](https://github.com/icoretech/airbroke/commit/00f957c094b071895efe1e0dd0af8a0a76f5d103))
- **route.ts:** include CORS headers in error responses to allow cross-origin requests ([08f997d](https://github.com/icoretech/airbroke/commit/08f997d25175ff32406253e25bb0a7cde8ba63d5))
- **route.ts:** include CORS headers in successful responses to allow cross-origin requests ([08f997d](https://github.com/icoretech/airbroke/commit/08f997d25175ff32406253e25bb0a7cde8ba63d5))

## [1.1.37](https://github.com/icoretech/airbroke/compare/v1.1.36...v1.1.37) (2023-07-19)

### Bug Fixes

- **deps:** update dependency ai to v2.1.21 ([7379260](https://github.com/icoretech/airbroke/commit/73792609aafab6c9ae8592fc8cfcc7a816d293b3))
- **deps:** update dependency ai to v2.1.22 ([#133](https://github.com/icoretech/airbroke/issues/133)) ([5032204](https://github.com/icoretech/airbroke/commit/5032204f7d58119822bd12c233d34c29816680cc))
- **deps:** update dependency next-auth to v4.22.3 ([19c8961](https://github.com/icoretech/airbroke/commit/19c896102fa8ed216ed7891124674289982eefd3))
- **deps:** update dependency superjson to v1.13.1 ([#132](https://github.com/icoretech/airbroke/issues/132)) ([a823e8a](https://github.com/icoretech/airbroke/commit/a823e8a27bdeb5d96fd1b29da93e9f6abcad150a))

## [1.1.36](https://github.com/icoretech/airbroke/compare/v1.1.35...v1.1.36) (2023-07-15)

### Features

- **SparkLine.tsx:** add Sparkline component to render a line chart based on provided data, to be used later ([859fb84](https://github.com/icoretech/airbroke/commit/859fb8454c489f746269493c7e41db609398361a))


### Bug Fixes

- **airbrakeActions.ts:** change import statement for revalidatePath from 'next/cache' to 'next/cache' to fix import error ([71b819d](https://github.com/icoretech/airbroke/commit/71b819dc851200166c352c9ea611c02009f37fd5))
- **airbrakeActions.ts:** change revalidatePath calls to revalidateTag to fix deprecated method call and improve caching ([71b819d](https://github.com/icoretech/airbroke/commit/71b819dc851200166c352c9ea611c02009f37fd5))
- **deps:** update dependency @tailwindcss/forms to v0.5.4 ([0dfd302](https://github.com/icoretech/airbroke/commit/0dfd302fba7a43a7662f103722d2d49b8a94face))
- **deps:** update dependency ai to v2.1.18 ([#115](https://github.com/icoretech/airbroke/issues/115)) ([23af4ea](https://github.com/icoretech/airbroke/commit/23af4ea070d2ff3f1d0afb33d7857a900360efaa))
- **deps:** update dependency ai to v2.1.19 ([0ba5d9d](https://github.com/icoretech/airbroke/commit/0ba5d9d86829aac16aaa07bd3081c1bff9ffe170))
- **deps:** update dependency ai to v2.1.20 ([#123](https://github.com/icoretech/airbroke/issues/123)) ([6efd275](https://github.com/icoretech/airbroke/commit/6efd275746050c1eea0218816e9869acdc65a2e3))
- **deps:** update dependency postcss to v8.4.26 ([#124](https://github.com/icoretech/airbroke/issues/124)) ([60dfa5c](https://github.com/icoretech/airbroke/commit/60dfa5cebc98b991ad20e1d0a508d14a97c09c04))
- **deps:** update dependency sharp to v0.32.3 ([#111](https://github.com/icoretech/airbroke/issues/111)) ([6bb08df](https://github.com/icoretech/airbroke/commit/6bb08dfc24400ee4f5fc5b4f51afa63faf7c4b61))
- **deps:** update dependency tailwindcss to v3.3.3 ([#125](https://github.com/icoretech/airbroke/issues/125)) ([67569b0](https://github.com/icoretech/airbroke/commit/67569b0043f94238b37c9735fad62c97e01e531f))
- **Form.tsx:** change import statement for useRouter from 'next/navigation' to 'next/router' to fix import error ([71b819d](https://github.com/icoretech/airbroke/commit/71b819dc851200166c352c9ea611c02009f37fd5))
- **Form.tsx:** change import statement for useTransition from 'react' to 'react' to fix import error ([71b819d](https://github.com/icoretech/airbroke/commit/71b819dc851200166c352c9ea611c02009f37fd5))
- **OccurrenceChartWrapper.tsx:** update the `OccurrencesChartWrapper` components to generate a complete list of hourly intervals for the past 14 days and fill in the occurrence counts. If there were no occurrences for a certain hour, it now displays zero on the chart, rather than skipping that hour ([0b42ae2](https://github.com/icoretech/airbroke/commit/0b42ae21c34a383c6b8e77083657072330a324bd))
- **route.ts:** change the URL in the responseJSON to remove "/notices" from the URL ([e9f4ec6](https://github.com/icoretech/airbroke/commit/e9f4ec693306789afbde04dbec4eb35a33b862b2))

## [1.1.35](https://github.com/icoretech/airbroke/compare/v1.1.34...v1.1.35) (2023-07-09)

### Features

- **AI.tsx:** add buttons to toggle between regular and detailed completion requests ([d5f7968](https://github.com/icoretech/airbroke/commit/d5f7968a93c9548205a30c7849d97e5dfd0d745c))
- **AI.tsx:** add support for 'isDetailMode' state to determine whether to include extra data in the completion request, closes https://github.com/icoretech/airbroke/issues/74 ([d5f7968](https://github.com/icoretech/airbroke/commit/d5f7968a93c9548205a30c7849d97e5dfd0d745c))
- **completion/route.ts:** use vercel/ai instead of chatgpt, closes https://github.com/icoretech/airbroke/issues/101 ([b7c487b](https://github.com/icoretech/airbroke/commit/b7c487be68ffeae09e7d9d6eeb1d7d7a6465f288))
- **route.ts:** add support for 'sendExtraData' query parameter to include extra data in the prompt for error handling ([d5f7968](https://github.com/icoretech/airbroke/commit/d5f7968a93c9548205a30c7849d97e5dfd0d745c))
- **route.ts:** truncate the prompt to fit within the OpenAI token limit of 4096 tokens ([d5f7968](https://github.com/icoretech/airbroke/commit/d5f7968a93c9548205a30c7849d97e5dfd0d745c))
- **route.ts:** use configurable OpenAI engine from environment variable AIRBROKE_OPENAI_ENGINE ([a3a695f](https://github.com/icoretech/airbroke/commit/a3a695fa82a8f81a008bf5a9caf83375ec79ecbd))


### Bug Fixes

- **AI.tsx:** scroll textarea to bottom when completion or error changes ([a3a695f](https://github.com/icoretech/airbroke/commit/a3a695fa82a8f81a008bf5a9caf83375ec79ecbd))
- **route.ts:** remove unused code related to notice data ([a3a695f](https://github.com/icoretech/airbroke/commit/a3a695fa82a8f81a008bf5a9caf83375ec79ecbd))
- **route.ts:** simplify error response message when user is not logged in ([a3a695f](https://github.com/icoretech/airbroke/commit/a3a695fa82a8f81a008bf5a9caf83375ec79ecbd))

## [1.1.34](https://github.com/icoretech/airbroke/compare/v1.1.33...v1.1.34) (2023-07-09)

### Features

- switch to fork of react-icons ([64b8d49](https://github.com/icoretech/airbroke/commit/64b8d49a04c4e8965628f0b7caf0f806b8d3c645))


### Bug Fixes

- hide open sidebar button when not necessary ([64b8d49](https://github.com/icoretech/airbroke/commit/64b8d49a04c4e8965628f0b7caf0f806b8d3c645))

## [1.1.33](https://github.com/icoretech/airbroke/compare/v1.1.32...v1.1.33) (2023-07-09)

### Features

- **.drone.jsonnet:** add support for building and pushing Docker images only when on the main branch ([adf3d4a](https://github.com/icoretech/airbroke/commit/adf3d4ab6e910fc23866cbe99429a93526db3c63))
- **.drone.jsonnet:** add support for building Docker images without pushing when on any branch other than main ([adf3d4a](https://github.com/icoretech/airbroke/commit/adf3d4ab6e910fc23866cbe99429a93526db3c63))
- **.env.dist:** add AIRBROKE_CACHE environment variable to enable resource caching (experimental) ([9daf70b](https://github.com/icoretech/airbroke/commit/9daf70bb4a40b3e3e08ca6713895cf5b7067ddf9))
- **db.ts:** refactor prisma initialization ([a513e31](https://github.com/icoretech/airbroke/commit/a513e31921133efa5316be1bb02a6f8150063007))
- **db.ts:** update PrismaClient initialization to include query logging in development environment ([6e0c4d7](https://github.com/icoretech/airbroke/commit/6e0c4d7a87f12ad8904d80addaef74cb653d03aa))
- disable caching on individual pages, make use of our customCache ([2e17c20](https://github.com/icoretech/airbroke/commit/2e17c2090a2211cc995da70f4a7fd24bb449c430))
- **lib/cache.ts:** add customCache function to enable caching of function results ([9daf70b](https://github.com/icoretech/airbroke/commit/9daf70bb4a40b3e3e08ca6713895cf5b7067ddf9))
- **notices.ts:** add _fetchNoticeIdsByProjectId and _fetchNoticeEnvs helper functions to encapsulate database queries for fetching notice IDs and environments by project ID ([334dfee](https://github.com/icoretech/airbroke/commit/334dfeeb7f4b14980bba9c52816ab776251da756))
- **projects.ts:** add caching to the getProjectById function ([6e0c4d7](https://github.com/icoretech/airbroke/commit/6e0c4d7a87f12ad8904d80addaef74cb653d03aa))
- **projects.ts:** add caching to the getProjects function ([6e0c4d7](https://github.com/icoretech/airbroke/commit/6e0c4d7a87f12ad8904d80addaef74cb653d03aa))
- **projects.ts:** add caching to the getProjectsGroupedByOrganization function ([6e0c4d7](https://github.com/icoretech/airbroke/commit/6e0c4d7a87f12ad8904d80addaef74cb653d03aa))
- **queries/notices.ts:** add caching to fetchNotices and fetchNoticeById functions ([6e0c4d7](https://github.com/icoretech/airbroke/commit/6e0c4d7a87f12ad8904d80addaef74cb653d03aa))
- **queries/occurrenceBookmarks.ts:** add caching to fetchOccurrenceBookmarks function ([6e0c4d7](https://github.com/icoretech/airbroke/commit/6e0c4d7a87f12ad8904d80addaef74cb653d03aa))
- **queries/occurrences.ts:** add caching to fetchOccurrences function ([6e0c4d7](https://github.com/icoretech/airbroke/commit/6e0c4d7a87f12ad8904d80addaef74cb653d03aa))


### Bug Fixes

- **api/ai/route.ts:** change import statement for prisma to use default import ([0e14177](https://github.com/icoretech/airbroke/commit/0e141777cecc5129f294b5e4e1560b2ea5a11fdc))
- **api/hc/route.ts:** change import statement for prisma to use default import ([0e14177](https://github.com/icoretech/airbroke/commit/0e141777cecc5129f294b5e4e1560b2ea5a11fdc))
- **api/v3/notices/route.ts:** change import statement for prisma to use default import ([0e14177](https://github.com/icoretech/airbroke/commit/0e141777cecc5129f294b5e4e1560b2ea5a11fdc))
- **auth.ts:** update import statement for prisma from "./db" to "@/lib/db" ([930dbc0](https://github.com/icoretech/airbroke/commit/930dbc06717edbd2c44effdedb514441050e698a))
- **components/OccurrenceChartWrapper.tsx:** change import statement for prisma to use default import ([0e14177](https://github.com/icoretech/airbroke/commit/0e141777cecc5129f294b5e4e1560b2ea5a11fdc))
- **components/project/OccurrencesChartWrapper.tsx:** change import statement for prisma to use default import ([0e14177](https://github.com/icoretech/airbroke/commit/0e141777cecc5129f294b5e4e1560b2ea5a11fdc))
- **db.ts:** update PrismaClient initialization to conditionally log queries and warnings based on NODE_ENV environment variable ([7bd6e6d](https://github.com/icoretech/airbroke/commit/7bd6e6dc31cd6d6d499200171dc8b377768d9f04))
- **deps:** update dependency postcss to v8.4.25 ([4dacb8d](https://github.com/icoretech/airbroke/commit/4dacb8d15314f617c816f8d67b4c640a8291d8f6))
- **deps:** update dependency prettier to v3 ([#98](https://github.com/icoretech/airbroke/issues/98)) ([7e31a4c](https://github.com/icoretech/airbroke/commit/7e31a4c9fa01c9cc3985289dae9e3fc522aecc79))
- **Form.tsx:** resolves warning: Cannot specify a "name" prop for a button that specifies a function as a formAction ([9711a11](https://github.com/icoretech/airbroke/commit/9711a1157891a2b740ab3399c7cef6d8b36d850a))
- **lib/actions/occurrenceActions.ts:** change import statement for prisma to use default import ([0e14177](https://github.com/icoretech/airbroke/commit/0e141777cecc5129f294b5e4e1560b2ea5a11fdc))
- **lib/actions/projectActions.ts:** change import statement for prisma to use default import ([0e14177](https://github.com/icoretech/airbroke/commit/0e141777cecc5129f294b5e4e1560b2ea5a11fdc))
- **lib/processError.ts:** change import statement for prisma to use default import ([0e14177](https://github.com/icoretech/airbroke/commit/0e141777cecc5129f294b5e4e1560b2ea5a11fdc))
- **lib/queries/notices.ts:** change import statement for prisma to use default import ([0e14177](https://github.com/icoretech/airbroke/commit/0e141777cecc5129f294b5e4e1560b2ea5a11fdc))
- **lib/queries/occurrenceBookmarks.ts:** change import statement for prisma to use default import ([0e14177](https://github.com/icoretech/airbroke/commit/0e141777cecc5129f294b5e4e1560b2ea5a11fdc))
- **lib/queries/occurrences.ts:** change import statement for prisma to use default import ([0e14177](https://github.com/icoretech/airbroke/commit/0e141777cecc5129f294b5e4e1560b2ea5a11fdc))
- **lib/queries/projects.ts:** change import statement for prisma to use default import ([0e14177](https://github.com/icoretech/airbroke/commit/0e141777cecc5129f294b5e4e1560b2ea5a11fdc))
- **middleware.ts:** update the matcher regular expression to exclude the _vercel directory from being matched ([e8cbcaa](https://github.com/icoretech/airbroke/commit/e8cbcaab00355e11eccedc8179d52a6450a99cbb))
- **projects/page.tsx:** change import statement for prisma to use default import ([0e14177](https://github.com/icoretech/airbroke/commit/0e141777cecc5129f294b5e4e1560b2ea5a11fdc))
- **testSetup.ts:** change import statement for prisma to use default import ([0e14177](https://github.com/icoretech/airbroke/commit/0e141777cecc5129f294b5e4e1560b2ea5a11fdc))

## [1.1.32](https://github.com/icoretech/airbroke/compare/v1.1.31...v1.1.32) (2023-06-26)

### Features

- **notices.ts:** add support for limiting the number of notices returned by getNotices function ([8d09776](https://github.com/icoretech/airbroke/commit/8d09776002d27459919d452ca581c272a7bffa5c))


### Bug Fixes

- **occurrences.ts:** unlimited data can crash prisma, default to 100 for now ([9d25777](https://github.com/icoretech/airbroke/commit/9d25777b8d20b4db4b289c0a45271c1fc7ddbae4))

## [1.1.31](https://github.com/icoretech/airbroke/compare/v1.1.30...v1.1.31) (2023-06-12)

### Features

- **package.json:** update next.js and related packages to stable version 13.4.5 ([ace107a](https://github.com/icoretech/airbroke/commit/ace107a3686021e1c86bcbbd0a614b9c4d798841))

## 1.1.30 (2023-06-08)

### Features

resolve buttons


### Bug Fixes

- **_actions.ts:** catch errors thrown by revalidatePath calls to prevent app from crashing ([d67c7e0](https://github.com/icoretech/airbroke/commit/d67c7e0af581b3ebb9ab6b42f5f8c133e5ca4f59))
- **.env.dist:** change COGNITO_ISSUER variable name to AIRBROKE_COGNITO_ISSUER to match the naming convention of other variables ([0215ac1](https://github.com/icoretech/airbroke/commit/0215ac1de3527e08573decd7c84cca2be11f4070))
- add invalidateProjectsCache, invalidateProjectCache and invalidateAllProjectCache functions to invalidate cache when a project is deleted or paused ([2680907](https://github.com/icoretech/airbroke/commit/2680907d92ff042f812796c4c08a061160efc4a6))
- add paused column to projects table in migration file ([2680907](https://github.com/icoretech/airbroke/commit/2680907d92ff042f812796c4c08a061160efc4a6))
- add paused field to Project model in Prisma schema ([2680907](https://github.com/icoretech/airbroke/commit/2680907d92ff042f812796c4c08a061160efc4a6))
- add type import for SortAttribute and SortDirection in project page component to avoid type errors ([78adf7a](https://github.com/icoretech/airbroke/commit/78adf7af91b2e06b860e00695549cc4fdbae97c5))
- adjust font color of title in Danger Zone section in Overview component ([821c96b](https://github.com/icoretech/airbroke/commit/821c96bac1b0ba5030201a1e5e4b41c919279d3d))
- adjust font color of title in Hourly Occurrences section in Overview component ([821c96b](https://github.com/icoretech/airbroke/commit/821c96bac1b0ba5030201a1e5e4b41c919279d3d))
- adjust unit of occurrence count in Overview component to be more accurate ([821c96b](https://github.com/icoretech/airbroke/commit/821c96bac1b0ba5030201a1e5e4b41c919279d3d))
- adjust wording of ConfirmationDialog component in Overview component to be more accurate ([821c96b](https://github.com/icoretech/airbroke/commit/821c96bac1b0ba5030201a1e5e4b41c919279d3d))
- adjust wording of Danger Zone section in Overview component to be more accurate ([821c96b](https://github.com/icoretech/airbroke/commit/821c96bac1b0ba5030201a1e5e4b41c919279d3d))
- adjust wording of NoData component in Overview component to be more accurate ([821c96b](https://github.com/icoretech/airbroke/commit/821c96bac1b0ba5030201a1e5e4b41c919279d3d))
- adjust wording of occurrence rate in Overview component to be more accurate ([821c96b](https://github.com/icoretech/airbroke/commit/821c96bac1b0ba5030201a1e5e4b41c919279d3d))
- adjust wording of Repository Information section in Overview component to be more accurate ([821c96b](https://github.com/icoretech/airbroke/commit/821c96bac1b0ba5030201a1e5e4b41c919279d3d))
- adjust wording of Test Zone section in Overview component to be more accurate ([821c96b](https://github.com/icoretech/airbroke/commit/821c96bac1b0ba5030201a1e5e4b41c919279d3d))
- **AI.tsx:** add console.log to log errors that occur when connection is closed due to an error ([9e7b49d](https://github.com/icoretech/airbroke/commit/9e7b49d2de183a413c708a0b350bb5e4531d3c71))
- **airbrakeActions.ts:** change projectId parameter type from bigint to string to match the type in the database ([f17e9ab](https://github.com/icoretech/airbroke/commit/f17e9ab4c767000b1122b00b4962bab3b9bf1986))
- **ai:** replace escaped newlines with actual newlines in the client-side event listener to display the data correctly ([53d9f09](https://github.com/icoretech/airbroke/commit/53d9f09515ff8c3bba2f01331768f3b39139fcd8))
- **app/_actions.ts:** import Notifier from @airbrake/node to use it in sendAirbrakeNodeException function ([8aa0ccd](https://github.com/icoretech/airbroke/commit/8aa0ccd8dce81bc5962933470285ffe6a73eabbf))
- **app/_actions.ts:** validate project name against new regex that allows dashes, underscores, and periods ([9f8abc5](https://github.com/icoretech/airbroke/commit/9f8abc54620acefc83a14ef88c8813cc15a0069d))
- **auth.ts:** remove unused parameters from signIn callback function ([a6210ca](https://github.com/icoretech/airbroke/commit/a6210ca6c807a3428e9f1258b6e7685e2a7ff7b3))
- **BacktraceLine.tsx:** handle case where fileUrl is null or undefined by rendering a span instead of a link ([3ddbef7](https://github.com/icoretech/airbroke/commit/3ddbef7e992994408cce1cc78c81c1daaf018d40))
- **bookmarks:** change revalidate time to 0 to always fetch latest bookmarks ([7b869f8](https://github.com/icoretech/airbroke/commit/7b869f88d7927e6d39a2caafbf0671d74c2c8a74))
- change error message in Airbrake JS test exception to match convention ([78adf7a](https://github.com/icoretech/airbroke/commit/78adf7af91b2e06b860e00695549cc4fdbae97c5))
- change handleDeleteProjectConfirm and handleDeleteProjectNoticesConfirm to not receive projectId as parameter ([2680907](https://github.com/icoretech/airbroke/commit/2680907d92ff042f812796c4c08a061160efc4a6))
- change project prop to projectId in ConfirmationDialog component ([2680907](https://github.com/icoretech/airbroke/commit/2680907d92ff042f812796c4c08a061160efc4a6))
- **components/BookmarksTable.tsx:** fix occurrence link href to use occurrence_id instead of occurrence.id ([e42676e](https://github.com/icoretech/airbroke/commit/e42676e08eb6aed94e221d7880551bbb59c3c366))
- **ConfirmationDialog:** increase z-index to prevent overlapping with other elements ([46a30c1](https://github.com/icoretech/airbroke/commit/46a30c189a437c0a10cb0d451d56cfa7c8ec881d))
- **Context.tsx:** add missing space between flex-shrink-0 and font-semibold classes in div element ([3a03939](https://github.com/icoretech/airbroke/commit/3a03939d9951b7aaed42f71c74f988d932ed6429))
- **docker-compose.yml:** reduce connection limit to 8 for development database to avoid overloading the database server ([f17e9ab](https://github.com/icoretech/airbroke/commit/f17e9ab4c767000b1122b00b4962bab3b9bf1986))
- **generate-release.yml:** uncomment changelog-notes-type to enable release notes to be generated from Github ([2ec90e6](https://github.com/icoretech/airbroke/commit/2ec90e65367159908ea45b6006dfd1a0ea645d73))
- **gitProvider.ts:** return empty string instead of '#' when url is not defined in default case of switch statement ([3ddbef7](https://github.com/icoretech/airbroke/commit/3ddbef7e992994408cce1cc78c81c1daaf018d40))
- increase max_connections to 23 in db service command in docker-compose.yml to avoid connection errors ([c2a9cd6](https://github.com/icoretech/airbroke/commit/c2a9cd69090c44f701963fcff46fbec5fb49a5c0))
- **lib/actions/occurrenceActions.ts:** add error handling for session not found when creating or removing occurrence bookmarks ([e42676e](https://github.com/icoretech/airbroke/commit/e42676e08eb6aed94e221d7880551bbb59c3c366))
- **middleware.ts:** exclude /icon route from SSR to avoid conflicts with favicon route ([0167cfb](https://github.com/icoretech/airbroke/commit/0167cfb868a0269f83eef68a6205d26c695ea652))
- **NoData.tsx:** remove unused state and useEffect, create new Notifier instance inside sendTestException function ([9e7b49d](https://github.com/icoretech/airbroke/commit/9e7b49d2de183a413c708a0b350bb5e4531d3c71))
- **NoData.tsx:** rename Notifier import to AirbrakeJsNotifier to avoid naming conflicts with sendAirbrakeNodeException function ([d67c7e0](https://github.com/icoretech/airbroke/commit/d67c7e0af581b3ebb9ab6b42f5f8c133e5ca4f59))
- **OccurrenceChartWrapper.tsx:** change occurrenceId type from bigint to string to match the type of the id in the database ([400fca7](https://github.com/icoretech/airbroke/commit/400fca7cb8c2b884cdd470120bf8807255a203d0))
- **occurrenceUtils.ts:** flattenObject function now returns single string values in arrays as is to improve readability of occurrence data ([46e7596](https://github.com/icoretech/airbroke/commit/46e7596be53644cec1ddae1fc1b15e43c1116c7c))
- **page.tsx:** remove unused project_id parameter from Notice component ([a693802](https://github.com/icoretech/airbroke/commit/a69380273d43dc799ef2e7b71ff11748d6a86856))
- **page.tsx:** replace throwing error with redirect to /projects when project is not found ([dd8dc1d](https://github.com/icoretech/airbroke/commit/dd8dc1dcb948c29be2790c74a740fdf965c12b67))
- **processError:** auto reinstate an occurrence when it is processed again ([b6ce009](https://github.com/icoretech/airbroke/commit/b6ce009bbba92277cf0384512202762e8b51194f))
- **project:** display 'Not set' for repository URL and main branch if they are not set ([c528e80](https://github.com/icoretech/airbroke/commit/c528e806a7577ee39db2f2f07ed478e072fb5f0d))
- remove unused import in airbrakeActions ([78adf7a](https://github.com/icoretech/airbroke/commit/78adf7af91b2e06b860e00695549cc4fdbae97c5))
- **route.ts:** add authentication check to GET method ([64e76bf](https://github.com/icoretech/airbroke/commit/64e76bfbaea56ea04cb0573fe311108fe7ee79cc))
- **route.ts:** add console.error to log errors that occur while processing response ([9e7b49d](https://github.com/icoretech/airbroke/commit/9e7b49d2de183a413c708a0b350bb5e4531d3c71))
- **route.ts:** handle error and close writer in finally block to ensure proper cleanup ([9ca0ca9](https://github.com/icoretech/airbroke/commit/9ca0ca9f5b7f070a5794d94a3518fc8b85582b10))
- **SidebarDesktop.tsx:** update link href to use a relative path instead of an absolute path ([0167cfb](https://github.com/icoretech/airbroke/commit/0167cfb868a0269f83eef68a6205d26c695ea652))
- toggleProjectPausedStatus function to toggle paused status of a project ([2680907](https://github.com/icoretech/airbroke/commit/2680907d92ff042f812796c4c08a061160efc4a6))
- update logo URL in NextAuth theme options to point to the correct image location ([fc1987a](https://github.com/icoretech/airbroke/commit/fc1987a6d44587a201d5a9399e7e3bdd1ef35c85))
- update revalidatePath calls to point to project page instead of notices page to avoid 404 errors ([d13bf38](https://github.com/icoretech/airbroke/commit/d13bf385ec336e500c0c40a6359d6a049d2c70fb))

## [1.1.29](https://github.com/icoretech/airbroke/compare/v1.1.28...v1.1.29) (2023-06-06)

### Features

- **page.tsx:** responsive tabs in project edit, closes https://github.com/icoretech/airbroke/issues/24 ([8c24e9a](https://github.com/icoretech/airbroke/commit/8c24e9a92d94416dc347ef56f1630b868a0195a2))

## [1.1.28](https://github.com/icoretech/airbroke/compare/v1.1.27...v1.1.28) (2023-06-06)

### Features

- add @testing-library/jest-dom/extend-expect import to testSetup.ts to extend jest-dom matchers ([1a5793a](https://github.com/icoretech/airbroke/commit/1a5793a21a718ff19a6f5494996f7a33965a7ab8))
- add test_next_data volume to docker-compose.yml to persist .next folder between test runs ([1a5793a](https://github.com/icoretech/airbroke/commit/1a5793a21a718ff19a6f5494996f7a33965a7ab8))
- **migration.sql:** add migration to make repo_branch field optional in projects table ([ae4eea2](https://github.com/icoretech/airbroke/commit/ae4eea2ce4eb84ae17cbabf1cfc1eb3ae41fba34))
- **page.tsx:** mobile tabs, refs https://github.com/icoretech/airbroke/issues/24 ([8a3d7a1](https://github.com/icoretech/airbroke/commit/8a3d7a1f57add1ee5d035b8e5f59cd6346cc40db))
- **project:** add Edit component to allow users to edit project information, closes https://github.com/icoretech/airbroke/issues/14 ([ae4eea2](https://github.com/icoretech/airbroke/commit/ae4eea2ce4eb84ae17cbabf1cfc1eb3ae41fba34))
- **projects.ts:** add updateProject function to update project data with form data ([ae4eea2](https://github.com/icoretech/airbroke/commit/ae4eea2ce4eb84ae17cbabf1cfc1eb3ae41fba34))
- **projects.ts:** add zod, zod-error, and zod-form-data dependencies to validate form data ([ae4eea2](https://github.com/icoretech/airbroke/commit/ae4eea2ce4eb84ae17cbabf1cfc1eb3ae41fba34))
- **schema.prisma:** make repo_branch field optional ([ae4eea2](https://github.com/icoretech/airbroke/commit/ae4eea2ce4eb84ae17cbabf1cfc1eb3ae41fba34))


### Bug Fixes

- increase max_connections to 23 in db service command in docker-compose.yml to avoid connection errors ([1a5793a](https://github.com/icoretech/airbroke/commit/1a5793a21a718ff19a6f5494996f7a33965a7ab8))
- **project:** display 'Not set' for repository URL and main branch if they are not set ([ae4eea2](https://github.com/icoretech/airbroke/commit/ae4eea2ce4eb84ae17cbabf1cfc1eb3ae41fba34))

## [1.1.27](https://github.com/icoretech/airbroke/compare/v1.1.26...v1.1.27) (2023-06-05)

### Features

- add npm-check-updates scripts to package.json to check and update dependencies ([44cb9ee](https://github.com/icoretech/airbroke/commit/44cb9ee228ebec66cb491beaf94d45601cf95aeb))
- **Backtrace.tsx:** add plain text copy button to backtrace component ([92c2345](https://github.com/icoretech/airbroke/commit/92c2345cb84d14f3cfb2982542b94a45bf90bec5))
- **DangerZone.tsx:** add toggle intake component to danger zone card, closes https://github.com/icoretech/airbroke/issues/52 ([9fe283a](https://github.com/icoretech/airbroke/commit/9fe283ab7aaac16736e861b245ae3fdef5c8caca))
- **Overview.tsx:** add project status to project overview ([9fe283a](https://github.com/icoretech/airbroke/commit/9fe283ab7aaac16736e861b245ae3fdef5c8caca))
- **ToggleIntake.tsx:** add toggle intake component to allow pausing and resuming of project data intake ([9fe283a](https://github.com/icoretech/airbroke/commit/9fe283ab7aaac16736e861b245ae3fdef5c8caca))

## [1.1.26](https://github.com/icoretech/airbroke/compare/v1.1.25...v1.1.26) (2023-05-31)

### Features

- **Form.tsx:** add button to create a project without a repository and handle form submission when no repository is provided ([00073de](https://github.com/icoretech/airbroke/commit/00073de29b10966d35d900a6c309cbd23de91483))
- **projectActions.ts:** add functionality to create a project without a repository when no data is provided ([00073de](https://github.com/icoretech/airbroke/commit/00073de29b10966d35d900a6c309cbd23de91483))

## [1.1.25](https://github.com/icoretech/airbroke/compare/v1.1.24...v1.1.25) (2023-05-31)

### Features

- **ai/route.ts:** add support for AIRBROKE_OPENAI_ORGANIZATION environment variable to be able to use OpenAI API with organization key ([7543903](https://github.com/icoretech/airbroke/commit/7543903f90f658acb336c6f3eaa2945aab1aac62))

## [1.1.24](https://github.com/icoretech/airbroke/compare/v1.1.23...v1.1.24) (2023-05-29)

### Features

- **gitProvider.ts:** add support for more Git repository providers and refactor composeFileUrl function to use the new fields in the Project model ([62147cf](https://github.com/icoretech/airbroke/commit/62147cfdd0bdf091f1fe8bf021bc6db32dbcc6be))


### Bug Fixes

- **BacktraceLine.tsx:** handle case where fileUrl is null or undefined by rendering a span instead of a link ([18da703](https://github.com/icoretech/airbroke/commit/18da70345feabd38c05ae026e4cda75f35140c8a))
- **gitProvider.ts:** return empty string instead of '#' when url is not defined in default case of switch statement ([18da703](https://github.com/icoretech/airbroke/commit/18da70345feabd38c05ae026e4cda75f35140c8a))

## [1.1.23](https://github.com/icoretech/airbroke/compare/v1.1.22...v1.1.23) (2023-05-29)

### Features

- add DangerZone component to Overview page to handle project deletion and notice deletion ([366ba8f](https://github.com/icoretech/airbroke/commit/366ba8fa8c00523e790c326bb27afa04308c35c5))
- add support for pausing and resuming projects, refs https://github.com/icoretech/airbroke/issues/52 ([366ba8f](https://github.com/icoretech/airbroke/commit/366ba8fa8c00523e790c326bb27afa04308c35c5))
- **notices:** experimental revalidation of project path after creating a new notice ([44901da](https://github.com/icoretech/airbroke/commit/44901da5ba8ec6a6d87d168446cdcbb71b6ba770))
- **page.tsx:** add first seen and last seen timestamps to occurrence page to provide more information to users ([e38a74d](https://github.com/icoretech/airbroke/commit/e38a74d0ead5035171b9e418308b64c37e128f33))
- **route.ts:** add check for paused project, refs https://github.com/icoretech/airbroke/issues/52 ([b819e04](https://github.com/icoretech/airbroke/commit/b819e04f5b954b1607a544090519758bbbf05092))
- **SidebarDesktop.tsx:** add TbClockPause icon to show when a project is paused in the sidebar, refs https://github.com/icoretech/airbroke/issues/52 ([eb6755d](https://github.com/icoretech/airbroke/commit/eb6755d65b2f43e7363608b5b5c8dcca6e71ecc9))


### Bug Fixes

- add invalidateProjectsCache, invalidateProjectCache and invalidateAllProjectCache functions to invalidate cache when a project is deleted or paused ([366ba8f](https://github.com/icoretech/airbroke/commit/366ba8fa8c00523e790c326bb27afa04308c35c5))
- add paused column to projects table in migration file ([366ba8f](https://github.com/icoretech/airbroke/commit/366ba8fa8c00523e790c326bb27afa04308c35c5))
- add paused field to Project model in Prisma schema ([366ba8f](https://github.com/icoretech/airbroke/commit/366ba8fa8c00523e790c326bb27afa04308c35c5))
- change handleDeleteProjectConfirm and handleDeleteProjectNoticesConfirm to not receive projectId as parameter ([366ba8f](https://github.com/icoretech/airbroke/commit/366ba8fa8c00523e790c326bb27afa04308c35c5))
- change project prop to projectId in ConfirmationDialog component ([366ba8f](https://github.com/icoretech/airbroke/commit/366ba8fa8c00523e790c326bb27afa04308c35c5))
- toggleProjectPausedStatus function to toggle paused status of a project ([366ba8f](https://github.com/icoretech/airbroke/commit/366ba8fa8c00523e790c326bb27afa04308c35c5))

## [1.1.22](https://github.com/icoretech/airbroke/compare/v1.1.21...v1.1.22) (2023-05-28)

### Features

- **page.tsx:** add support for rendering environment, session and params tabs only if occurrence has respective properties ([2a8eadd](https://github.com/icoretech/airbroke/commit/2a8eaddb2a8504547f0ee9b66be2461100328d8a))


### Bug Fixes

- **occurrenceUtils.ts:** flattenObject function now returns single string values in arrays as is to improve readability of occurrence data ([4494628](https://github.com/icoretech/airbroke/commit/4494628bdf39ad2f92a2cee3ec410c3c6ce35c74))

## [1.1.21](https://github.com/icoretech/airbroke/compare/v1.1.20...v1.1.21) (2023-05-28)

### Features

- **Context.tsx:** add horizontal scrolling to occurrence context display to improve usability when displaying large objects ([1ba9ef8](https://github.com/icoretech/airbroke/commit/1ba9ef8884b4289b8a3d6be30ddcff818f0ebd52))


### Bug Fixes

- **Context.tsx:** add missing space between flex-shrink-0 and font-semibold classes in div element ([1711f4c](https://github.com/icoretech/airbroke/commit/1711f4c5fc112c6183a4ea5972e463227047596c))
- **page.tsx:** replace throwing error with redirect to /projects when project is not found ([2a893e1](https://github.com/icoretech/airbroke/commit/2a893e17b2a3115b15942bd58796c6a8f772d4f0))

## [1.1.20](https://github.com/icoretech/airbroke/compare/v1.1.19...v1.1.20) (2023-05-28)

### Features

- **occurrence/[occurrence_id]/page.tsx:** add generateMetadata function to set the page title to the occurrence message ([c9f53cb](https://github.com/icoretech/airbroke/commit/c9f53cb37b97920c060d1e170874358e6a624ca8))


### Bug Fixes

- **components/BookmarksTable.tsx:** fix occurrence link href to use occurrence_id instead of occurrence.id ([c9f53cb](https://github.com/icoretech/airbroke/commit/c9f53cb37b97920c060d1e170874358e6a624ca8))
- **lib/actions/occurrenceActions.ts:** add error handling for session not found when creating or removing occurrence bookmarks ([c9f53cb](https://github.com/icoretech/airbroke/commit/c9f53cb37b97920c060d1e170874358e6a624ca8))

## [1.1.19](https://github.com/icoretech/airbroke/compare/v1.1.18...v1.1.19) (2023-05-28)

### Features

- **Filter.tsx:** add filter component to allow filtering notices by environment ([8bead37](https://github.com/icoretech/airbroke/commit/8bead37ceb54531805429a9d3d5a38a46fa12a0d))
- **notices.ts:** add getNoticeEnvs function to retrieve unique envs for a given project ID ([1386274](https://github.com/icoretech/airbroke/commit/1386274dba3eeeaac04c3661e1006fbb37b36d4e))
- **page.tsx:** add Filter component to page and pass unique environment array to it, update NoticesTable component to receive searchParams object instead of individual props ([8bead37](https://github.com/icoretech/airbroke/commit/8bead37ceb54531805429a9d3d5a38a46fa12a0d))
- **Sort.tsx:** remove unused SortDirection import and update toggleSort function to use searchParams object ([8bead37](https://github.com/icoretech/airbroke/commit/8bead37ceb54531805429a9d3d5a38a46fa12a0d))

## [1.1.18](https://github.com/icoretech/airbroke/compare/v1.1.17...v1.1.18) (2023-05-28)

### Features

- add getHourlyOccurrenceRateForLast14Days function to calculate hourly occurrence rate for last 14 days ([5974d4d](https://github.com/icoretech/airbroke/commit/5974d4dc5417cbf596db6a9d0388340bbd613f0c))
- add revalidate constant to pages and components to improve Next.js ISR performance ([0307ccc](https://github.com/icoretech/airbroke/commit/0307ccc6a7640e365e6ce42a757dd65c366de2b2))
- add support for displaying hourly occurrence rate in Overview component ([5974d4d](https://github.com/icoretech/airbroke/commit/5974d4dc5417cbf596db6a9d0388340bbd613f0c))
- **ConfirmationDialog.tsx:** add support for deleting all errors associated with a project ([0307ccc](https://github.com/icoretech/airbroke/commit/0307ccc6a7640e365e6ce42a757dd65c366de2b2))
- **occurrenceActions.ts:** add revalidation of occurrence path when creating or removing a bookmark to keep data up to date ([e7e73bc](https://github.com/icoretech/airbroke/commit/e7e73bc7665d230ebb63959d58f3fbd024c4ccb5))
- **OccurrencesChartWrapper.tsx:** create new component to display hourly occurrence chart for a list of occurrence ids ([0307ccc](https://github.com/icoretech/airbroke/commit/0307ccc6a7640e365e6ce42a757dd65c366de2b2))
- **Overview.tsx:** add chart section to display hourly occurrences in the past 14 days ([0307ccc](https://github.com/icoretech/airbroke/commit/0307ccc6a7640e365e6ce42a757dd65c366de2b2))
- **Overview.tsx:** add statistics section to display project statistics ([0307ccc](https://github.com/icoretech/airbroke/commit/0307ccc6a7640e365e6ce42a757dd65c366de2b2))
- **queries/notices.ts:** add function to get all notice IDs for a given projectId ([0307ccc](https://github.com/icoretech/airbroke/commit/0307ccc6a7640e365e6ce42a757dd65c366de2b2))


### Bug Fixes

- adjust font color of title in Danger Zone section in Overview component ([5974d4d](https://github.com/icoretech/airbroke/commit/5974d4dc5417cbf596db6a9d0388340bbd613f0c))
- adjust font color of title in Hourly Occurrences section in Overview component ([5974d4d](https://github.com/icoretech/airbroke/commit/5974d4dc5417cbf596db6a9d0388340bbd613f0c))
- adjust unit of occurrence count in Overview component to be more accurate ([5974d4d](https://github.com/icoretech/airbroke/commit/5974d4dc5417cbf596db6a9d0388340bbd613f0c))
- adjust wording of ConfirmationDialog component in Overview component to be more accurate ([5974d4d](https://github.com/icoretech/airbroke/commit/5974d4dc5417cbf596db6a9d0388340bbd613f0c))
- adjust wording of Danger Zone section in Overview component to be more accurate ([5974d4d](https://github.com/icoretech/airbroke/commit/5974d4dc5417cbf596db6a9d0388340bbd613f0c))
- adjust wording of NoData component in Overview component to be more accurate ([5974d4d](https://github.com/icoretech/airbroke/commit/5974d4dc5417cbf596db6a9d0388340bbd613f0c))
- adjust wording of occurrence rate in Overview component to be more accurate ([5974d4d](https://github.com/icoretech/airbroke/commit/5974d4dc5417cbf596db6a9d0388340bbd613f0c))
- adjust wording of Repository Information section in Overview component to be more accurate ([5974d4d](https://github.com/icoretech/airbroke/commit/5974d4dc5417cbf596db6a9d0388340bbd613f0c))
- adjust wording of Test Zone section in Overview component to be more accurate ([5974d4d](https://github.com/icoretech/airbroke/commit/5974d4dc5417cbf596db6a9d0388340bbd613f0c))

## [1.1.17](https://github.com/icoretech/airbroke/compare/v1.1.16...v1.1.17) (2023-05-27)

### Features

- **bookmark button:** add bookmark button component to allow users to bookmark or remove bookmark from an occurrence ([4957165](https://github.com/icoretech/airbroke/commit/49571656d0b4ffd53e0dd060d521e0d8a087bb55))
- **occurrence actions:** add functions to create and remove occurrence bookmarks and revalidate bookmarks page after bookmarking or removing bookmark from an occurrence ([4957165](https://github.com/icoretech/airbroke/commit/49571656d0b4ffd53e0dd060d521e0d8a087bb55))
- **occurrence page:** add bookmark button to occurrence page to allow users to bookmark occurrences, closes https://github.com/icoretech/airbroke/issues/36 ([4957165](https://github.com/icoretech/airbroke/commit/49571656d0b4ffd53e0dd060d521e0d8a087bb55))
- **occurrenceBookmarks.ts:** add checkOccurrenceBookmarkExistence function to check if a bookmark exists for a given user and occurrence ID ([4957165](https://github.com/icoretech/airbroke/commit/49571656d0b4ffd53e0dd060d521e0d8a087bb55))

## [1.1.16](https://github.com/icoretech/airbroke/compare/v1.1.15...v1.1.16) (2023-05-27)

### Features

- add getProjectById query function to fetch a single project by ID ([ea6844c](https://github.com/icoretech/airbroke/commit/ea6844c413046924877fd39a4574a925f4bdac54))
- add icons to project edit page tabs to improve UX and make it easier to identify each tab ([ea6844c](https://github.com/icoretech/airbroke/commit/ea6844c413046924877fd39a4574a925f4bdac54))
- add support for sending test exceptions to Airbrake JS and Airbrake Node ([ea6844c](https://github.com/icoretech/airbroke/commit/ea6844c413046924877fd39a4574a925f4bdac54))
- **bookmarks:** replace OccurrencesTable with BookmarksTable component to display bookmarks and improve search functionality ([26a6c0a](https://github.com/icoretech/airbroke/commit/26a6c0aa41509267ae09bdf6f0f062779f98489b))
- **NoData.tsx:** add optional showHeader prop to conditionally render header in NoData component ([2f73cc6](https://github.com/icoretech/airbroke/commit/2f73cc64e673541340e86cf081bc94abd7c8021c))
- **occurrence page:** replace prisma query with getOccurrenceById function in occurrence page and related components to improve code semantics and readability ([2fba1fa](https://github.com/icoretech/airbroke/commit/2fba1fa8af97a0ba7ca76f8a8186ef516e709520))
- **occurrenceBookmarks:** add function to fetch occurrence bookmarks based on provided search parameters ([26a6c0a](https://github.com/icoretech/airbroke/commit/26a6c0aa41509267ae09bdf6f0f062779f98489b))
- **occurrences.ts:** add cached function to fetch a single occurrence by ID ([ea6844c](https://github.com/icoretech/airbroke/commit/ea6844c413046924877fd39a4574a925f4bdac54))
- **occurrences.ts:** add function to fetch occurrences based on provided search parameters ([ea6844c](https://github.com/icoretech/airbroke/commit/ea6844c413046924877fd39a4574a925f4bdac54))
- **Overview.tsx:** add Test Zone section to Overview component and use NoData component to display message when no exceptions are recorded ([2f73cc6](https://github.com/icoretech/airbroke/commit/2f73cc64e673541340e86cf081bc94abd7c8021c))
- **public:** add demo gif to be used in the README file ([e2fc24c](https://github.com/icoretech/airbroke/commit/e2fc24ce064b7970dbe3e19eebb716f6d211d425))
- **queries/projects.ts:** add getProjects function to fetch projects from the database based on optional search term, refs https://github.com/icoretech/airbroke/issues/41 ([6a2660d](https://github.com/icoretech/airbroke/commit/6a2660d6d49fd898b795d384b266da0ff664ec60))
- **queries/projects.ts:** add getProjectsGroupedByOrganization function to fetch projects grouped by organization from the database ([6a2660d](https://github.com/icoretech/airbroke/commit/6a2660d6d49fd898b795d384b266da0ff664ec60))


### Bug Fixes

- add type import for SortAttribute and SortDirection in project page component to avoid type errors ([ea6844c](https://github.com/icoretech/airbroke/commit/ea6844c413046924877fd39a4574a925f4bdac54))
- **bookmarks:** change revalidate time to 0 to always fetch latest bookmarks ([26a6c0a](https://github.com/icoretech/airbroke/commit/26a6c0aa41509267ae09bdf6f0f062779f98489b))
- change error message in Airbrake JS test exception to match convention ([ea6844c](https://github.com/icoretech/airbroke/commit/ea6844c413046924877fd39a4574a925f4bdac54))
- remove unused import in airbrakeActions ([ea6844c](https://github.com/icoretech/airbroke/commit/ea6844c413046924877fd39a4574a925f4bdac54))

## [1.1.15](https://github.com/icoretech/airbroke/compare/v1.1.14...v1.1.15) (2023-05-26)

### Features

- **OccurrenceChart.tsx:** add custom colors to chart bars and labels ([211237e](https://github.com/icoretech/airbroke/commit/211237ebf11a2a5eda9187e94a2dd8eb1611fb7c))
- **OccurrenceChart.tsx:** add custom grid and label colors to chart scales ([211237e](https://github.com/icoretech/airbroke/commit/211237ebf11a2a5eda9187e94a2dd8eb1611fb7c))
- **OccurrenceChart.tsx:** add custom tooltip styles to chart ([211237e](https://github.com/icoretech/airbroke/commit/211237ebf11a2a5eda9187e94a2dd8eb1611fb7c))
- **OccurrenceChart.tsx:** add hover colors to chart bars ([211237e](https://github.com/icoretech/airbroke/commit/211237ebf11a2a5eda9187e94a2dd8eb1611fb7c))
- **OccurrenceChart.tsx:** convert data to Chart.js format and add options ([8cc5159](https://github.com/icoretech/airbroke/commit/8cc5159411925051ade73788ba681ef0bcca73fd))
- **OccurrenceChart.tsx:** remove chart legend ([211237e](https://github.com/icoretech/airbroke/commit/211237ebf11a2a5eda9187e94a2dd8eb1611fb7c))
- **OccurrenceChartWrapper.tsx:** add margin bottom to chart title for better spacing ([211237e](https://github.com/icoretech/airbroke/commit/211237ebf11a2a5eda9187e94a2dd8eb1611fb7c))

## [1.1.14](https://github.com/icoretech/airbroke/compare/v1.1.13...v1.1.14) (2023-05-26)

### Features

- **OccurrenceChartWrapper:** add charts ([378e642](https://github.com/icoretech/airbroke/commit/378e642478dfe7a76c4c8a777dd8adee29259f25))
- **page.tsx:** add select clause to occurrence query to only retrieve the id field ([7f54fbb](https://github.com/icoretech/airbroke/commit/7f54fbb0ae508e07a66f819f29fd141a1a18fe17))
- **README.md:** add occurrence charts to the list of features ([1e73036](https://github.com/icoretech/airbroke/commit/1e730366c2f1cc2581d941cd9fe8cb61daf5d943))

## [1.1.13](https://github.com/icoretech/airbroke/compare/v1.1.12...v1.1.13) (2023-05-26)

### Features

- **ActionsMenu.tsx:** add ProjectActionsMenu component to display project actions menu with links to project overview and API key configuration pages ([f1a5642](https://github.com/icoretech/airbroke/commit/f1a5642cd5f39575b483da0e7201f86ce879b49d))
- add bookmarks table to allow users to bookmark occurrences ([f1a5642](https://github.com/icoretech/airbroke/commit/f1a5642cd5f39575b483da0e7201f86ce879b49d))
- add user, account, session, and verification token tables to support authentication and authorization ([f1a5642](https://github.com/icoretech/airbroke/commit/f1a5642cd5f39575b483da0e7201f86ce879b49d))
- **api, factories, app:** update table names to plural form to follow convention and improve semantics. Add a new page for displaying a notice's occurrences. ([f1a5642](https://github.com/icoretech/airbroke/commit/f1a5642cd5f39575b483da0e7201f86ce879b49d))
- **bookmarks, notices, sidebar:** add bookmarks page to sidebar, add search functionality to bookmarks and notices pages, refactor OccurrencesTable to receive occurrencesIds instead of occurrences, add id to jwt token to persist user id across sessions, add types to next-auth session to include user id, add next-auth.d.ts to include types, update tsconfig.json to include next-auth.d.ts file. ([b06a4a9](https://github.com/icoretech/airbroke/commit/b06a4a9d7ac90a7f567d6aad0ac058a3a803338e))
- **migration.sql:** add triggers and functions to increment/decrement project notices count and update hourly occurrences count on occurrence creation and deletion ([28cbbe7](https://github.com/icoretech/airbroke/commit/28cbbe7d2a2888c2fa0b3926bbcbe84502888745))
- **migration.sql:** refactor database schema to improve performance and add new features, including new tables for accounts, sessions, users, and occurrence bookmarks. Copy data from old tables to new ones. Add foreign key constraints and create new indexes. Drop old tables. ([f1a5642](https://github.com/icoretech/airbroke/commit/f1a5642cd5f39575b483da0e7201f86ce879b49d))
- **next.config.js:** add old routes for occurrences and notices ([92c7739](https://github.com/icoretech/airbroke/commit/92c7739636dd9052768e58b0731797e0d417672b))
- **next.config.js:** enable typedRoutes experimental feature ([f1a5642](https://github.com/icoretech/airbroke/commit/f1a5642cd5f39575b483da0e7201f86ce879b49d))
- **occurrence/[occurrence_id]/page.tsx:** add Occurrence page component with tabs to display occurrence details and related data ([f1a5642](https://github.com/icoretech/airbroke/commit/f1a5642cd5f39575b483da0e7201f86ce879b49d))
- **Overview.tsx:** add confirmation dialogs to delete project and delete all errors for a project ([f1a5642](https://github.com/icoretech/airbroke/commit/f1a5642cd5f39575b483da0e7201f86ce879b49d))
- **package.json:** add @next-auth/prisma-adapter dependency ([f1a5642](https://github.com/icoretech/airbroke/commit/f1a5642cd5f39575b483da0e7201f86ce879b49d))
- **page.tsx:** add support for search query parameter to filter projects by name ([f1a5642](https://github.com/icoretech/airbroke/commit/f1a5642cd5f39575b483da0e7201f86ce879b49d))
- **page.tsx:** remove occurrence page component as it is no longer used in the application ([f1a5642](https://github.com/icoretech/airbroke/commit/f1a5642cd5f39575b483da0e7201f86ce879b49d))
- **prisma/migrations:** make several columns on occurrence table required by removing NOT NULL constraint ([f1a5642](https://github.com/icoretech/airbroke/commit/f1a5642cd5f39575b483da0e7201f86ce879b49d))
- **Sort.tsx, page.tsx:** add sorting functionality to the project notices page and refactor the page to use tabs for better navigation and organization ([f1a5642](https://github.com/icoretech/airbroke/commit/f1a5642cd5f39575b483da0e7201f86ce879b49d))


### Bug Fixes

- **airbrakeActions.ts:** change projectId parameter type from bigint to string to match the type in the database ([f1a5642](https://github.com/icoretech/airbroke/commit/f1a5642cd5f39575b483da0e7201f86ce879b49d))
- **docker-compose.yml:** reduce connection limit to 8 for development database to avoid overloading the database server ([f1a5642](https://github.com/icoretech/airbroke/commit/f1a5642cd5f39575b483da0e7201f86ce879b49d))
- **OccurrenceChartWrapper.tsx:** change occurrenceId type from bigint to string to match the type of the id in the database ([52619ec](https://github.com/icoretech/airbroke/commit/52619ec69b3935825a55623a7d10028e687c465f))
- **page.tsx:** remove unused project_id parameter from Notice component ([d6f5336](https://github.com/icoretech/airbroke/commit/d6f53369512d88131bf56cf126a7409cfc77931a))
- update revalidatePath calls to point to project page instead of notices page to avoid 404 errors ([7b359b5](https://github.com/icoretech/airbroke/commit/7b359b5446e32dfbbc6eb044c1eb6dc466457173))

## [1.1.12](https://github.com/icoretech/airbroke/compare/v1.1.11...v1.1.12) (2023-05-25)

### Features

- add Render YAML configuration file to deploy airbroke app on Render platform with a free web service and a free database service ([e345f1d](https://github.com/icoretech/airbroke/commit/e345f1dd6568b3b8085df9bd9197a1c659ddf2ff))
- **next.config.js:** add support for imgur.com domain in images configuration to allow image loading from imgur.com domain ([3b52e56](https://github.com/icoretech/airbroke/commit/3b52e5686abb7f986c2ea085249d72a0a1d38c6e))
- **occurrenceActions.ts:** add performReplay function to replay HTTP requests ([b590b2f](https://github.com/icoretech/airbroke/commit/b590b2f81a3837e007fead61851877f2b1eacf77))
- **ProjectsTable.tsx:** add hover effect to project list items to improve user experience ([6cab703](https://github.com/icoretech/airbroke/commit/6cab703459b7aac2d5157048ea3c0b544976f909))
- **render.yaml:** add environment variables for NextAuth.js configuration ([76962e7](https://github.com/icoretech/airbroke/commit/76962e7274963d56ece8f509370452f7dfaa8eaa))

## 1.1.11 (2023-05-22)

## What's Changed

- build(deps-dev): bump @types/node from 20.2.2 to 20.2.3 by @dependabot in https://github.com/icoretech/airbroke/pull/27


**Full Changelog**: https://github.com/icoretech/airbroke/compare/v1.1.10...v1.1.11

## 1.1.10 (2023-05-22)

**Full Changelog**: https://github.com/icoretech/airbroke/compare/v1.1.9...v1.1.10

## 1.1.9 (2023-05-22)

**Full Changelog**: https://github.com/icoretech/airbroke/compare/v1.1.8...v1.1.9

## 1.1.8 (2023-05-21)

**Full Changelog**: https://github.com/icoretech/airbroke/compare/v1.1.7...v1.1.8

## 1.1.7 (2023-05-21)

**Full Changelog**: https://github.com/icoretech/airbroke/compare/v1.1.6...v1.1.7

## 1.1.6 (2023-05-21)

**Full Changelog**: https://github.com/icoretech/airbroke/compare/v1.1.5...v1.1.6

## 1.1.5 (2023-05-21)

**Full Changelog**: https://github.com/icoretech/airbroke/compare/v1.1.4...v1.1.5

## 1.1.4 (2023-05-21)

**Full Changelog**: https://github.com/icoretech/airbroke/compare/v1.1.3...v1.1.4

## [1.1.3](https://github.com/icoretech/airbroke/compare/v1.1.2...v1.1.3) (2023-05-20)

### Features

- **README.md:** replace old logo with new logo and update title to reflect the change ([ace8d6d](https://github.com/icoretech/airbroke/commit/ace8d6de80444ae5116e93641ba708887336fb8e))


### Bug Fixes

- **auth.ts:** remove unused parameters from signIn callback function ([b3ede4c](https://github.com/icoretech/airbroke/commit/b3ede4c34cb8fcc8b9a33b2cbb98ffe8bed0508f))

## [1.1.2](https://github.com/icoretech/airbroke/compare/v1.1.1...v1.1.2) (2023-05-20)

### Features

- add authentication! ([8a09b4a](https://github.com/icoretech/airbroke/commit/8a09b4a90e9208b4ffc28c6c7218c6220b4bb45b))
- **auth.ts:** add authentication providers and callbacks ([8a09b4a](https://github.com/icoretech/airbroke/commit/8a09b4a90e9208b4ffc28c6c7218c6220b4bb45b))
- **build.yml:** set latest tag for all images ([2fc170a](https://github.com/icoretech/airbroke/commit/2fc170ac58ab9b843e349660157e455d734eacbb))
- **generate-release.yml:** add versioning-strategy field to always bump patch version on release generation ([7f587b8](https://github.com/icoretech/airbroke/commit/7f587b88cf6178865fc42669d2358dda47ed9626))
- **HomeButton.tsx:** add LoginButton and LogoutButton components ([8a09b4a](https://github.com/icoretech/airbroke/commit/8a09b4a90e9208b4ffc28c6c7218c6220b4bb45b))
- **middleware.ts:** add middleware to protect all routes except for API and static files ([8a09b4a](https://github.com/icoretech/airbroke/commit/8a09b4a90e9208b4ffc28c6c7218c6220b4bb45b))
- **next.config.js:** add external packages to serverComponentsExternalPackages option in experimental config ([8a09b4a](https://github.com/icoretech/airbroke/commit/8a09b4a90e9208b4ffc28c6c7218c6220b4bb45b))
- **notices:** add new route for creating notices and refactor existing routes to use it ([4a986db](https://github.com/icoretech/airbroke/commit/4a986db4aada2ee11bdde9cce7db0c82d9cba7f6))
- **package.json:** update next-auth and octokit dependencies to latest versions to improve security and functionality ([8a09b4a](https://github.com/icoretech/airbroke/commit/8a09b4a90e9208b4ffc28c6c7218c6220b4bb45b))
- **page.tsx:** add authentication check to HomePage component ([8a09b4a](https://github.com/icoretech/airbroke/commit/8a09b4a90e9208b4ffc28c6c7218c6220b4bb45b))
- **project:** add Overview component to display project overview information ([9065734](https://github.com/icoretech/airbroke/commit/90657348cf1d05460014d3fbe03b638c78559801))
- **route.ts:** add authentication middleware to auth route ([8a09b4a](https://github.com/icoretech/airbroke/commit/8a09b4a90e9208b4ffc28c6c7218c6220b4bb45b))
- **SidebarDesktop.tsx:** add LogoutButton component to user profile section ([8a09b4a](https://github.com/icoretech/airbroke/commit/8a09b4a90e9208b4ffc28c6c7218c6220b4bb45b))


### Bug Fixes

- **ConfirmationDialog:** increase z-index to prevent overlapping with other elements ([9065734](https://github.com/icoretech/airbroke/commit/90657348cf1d05460014d3fbe03b638c78559801))
- **route.ts:** add authentication check to GET method ([8a09b4a](https://github.com/icoretech/airbroke/commit/8a09b4a90e9208b4ffc28c6c7218c6220b4bb45b))

## 1.1.1 (2023-05-19)

**Full Changelog**: https://github.com/icoretech/airbroke/compare/v1.1.0...v1.1.1

## 1.1.0 (2023-05-19)

**Full Changelog**: https://github.com/icoretech/airbroke/compare/v1.0.0...v1.1.0

## 1.0.0 (2023-05-19)

### Features

- **occurrence:** add occurrenceUtils module with flattenObject function to flatten nested objects into an array of key-value pairs ([1ce5e68](https://github.com/icoretech/airbroke/commit/1ce5e68b35ec63efb0ed32fc508b2ffcc6d5fb09))
- **page.tsx:** add tab navigation to occurrence page for easier access to different occurrence details ([7f65d04](https://github.com/icoretech/airbroke/commit/7f65d04259c4fd8aba82999dc45a603390e6abea))


### Bug Fixes

- **route.ts:** handle error and close writer in finally block to ensure proper cleanup ([8ae4709](https://github.com/icoretech/airbroke/commit/8ae470900b8259c7697693a507a2a6bf8315e185))
