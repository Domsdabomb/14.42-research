# Run 5 and run 6 GOT facts (14.42, probe v6)

All slot numbers are relative to GOT base delta `0x1d0000` from VT. Run 6 is
probe v6 on a new boot (VT `0x83a2ccde8`). Raw run 5 dump:
`analysis/run5_dump.txt`.

| Item | Run 5 | Run 6 |
|---|---|---|
| external entries in GOT+`0x0..0x6000`; last entry | 996; GOT+`0x3c20` | 1054; GOT+`0x3c20` |
| noise entries (`0x8000000xx`); outside-window real entries | 144; 4 | 144; 4 |
| libc base (candidate, from known RVAs) | `0x800808000` | `0x80e888000` |
| lowest libc / memcpy / time | `0x490`@`0x19b8` / `0x5ad80`@`0x3bf0` / `0x64cb0`@`0x2018` | same |
| libc value clusters | 160 + 56 | 160 + 56 |
| `0x50` value pairs (all / libc band) | 34 unique, 36 slot pairs / 10 | 42 unique, 44 slot pairs / 10 |
| slot `0x2828` (14.20 longjmp) | `0x82e653d90` | `0x80a1d3d90` |
| slots `0x3e38`, `0x46f8`, `0x4fd0`; slot `0x3428` | 0; not libkernel | 0; not libkernel |

Run 6 extra external entries: `0x1b268@0x880858740`,
`0x272a8@0x880997dc0`, `0x272d0@0x880995b00`, `0x27390@0x880808020`.
Counts differ per boot: `fr_is_module_like()` drops a library near WebKit
(ASLR). The cluster, bands and 10 pairs agree in both runs.

## Libc-band `0x50` pairs (lo RVA@GOT slot -> hi RVA@GOT slot)

A `0x4ef0@0x1918` -> `0x4f40@0x3a88`;
B `0x167e0@0x1960` -> `0x16830@0xbc0`, `0x1570`;
C `0x427d0@0x1930` -> `0x42820@0x2198`;
D `0x5de20@0x2a68` -> `0x5de70@0x1438`, `0x2a40`;
E `0x7b5a0@0x15f8` -> `0x7b5f0@0x1998`;
F `0xda410@0x2158` -> `0xda460@0x2180`;
G `0xdcfd0@0x1808` -> `0xdd020@0x2110`;
H `0xdd0b0@0x15a8` -> `0xdd100@0x1580`;
I `0xdd100@0x1580` -> `0xdd150@0x2220`;
J `0xdf000@0x3ad0` -> `0xdf050@0x2298`.

## Notes

- The 14.42 libc band fits `libSceLibcInternal`: 14.00 memcpy RVA `0x5ad80`,
  text size `0x128000`; the 14.20 WebKit setjmp/longjmp imports sit in that
  module. The 10 pairs are in this band.
- PS5 `libc` setjmp/longjmp pairs are `0x50` apart: 14.10 `libc.prx`
  `0xb0020`/`0xb0070`, 14.20 GOT slots `0x3e38`/`0x2828` (verified by
  behavior). The 14.42 `libc.prx` offsets are not known; the GOT table has
  1058 real entries and ends at `0x3c20`. The 14.00/14.23 JSC low12 hint
  (`0x530`/`0xf20`) matches no libc-band value.
- Candidate D: `setjmp` libc+`0x5de20` @ GOT+`0x2a68`, `longjmp`
  libc+`0x5de70` @ GOT+`0x2a40`; candidate E hi is `strerror` (`0x7b5a0`).
