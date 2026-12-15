# Peregrin3 homepage comparison

[Open the interactive comparison](https://htmlpreview.github.io/?https://raw.githubusercontent.com/ideeazz1/peregrin3-site/review/connected-previews/design-review/index.html) · [Production](https://peregrin3.com/) · [Source changes](https://github.com/ideeazz1/peregrin3-site/compare/cdcd39039000a76eeed160dbcc6ec5c767149d89...3fabc9d02847e5f5292a714e22c589c90b3fe446)

The viewer reads the two GitHub snapshots in your browser. Choose a section and switch between **Before** and **After**. Each switch resets the example. Use **ES** for Spanish.

The left images show the live homepage captured at `cdcd390`. The right images show `3fabc9d`. Both were captured in Chrome with reduced motion. Open any image at full size.

## Platform

Select Intelligence to see why an empty truck in Waco could pick up the 3 PM load. Select Workflows to follow the signed receipt into billing.

| Before · 1440px | After · 1440px |
| --- | --- |
| ![Live Platform at 1440px](before-1440-build.png) | ![Proposed Platform at 1440px](after-1440-build.png) |

| Before · 390px | After · 390px |
| --- | --- |
| ![Live Platform at 390px](before-390-build.png) | ![Proposed Platform at 390px](after-390-build.png) |

## Logistics broker

Find a matching truck, check the rate and confirm both sides. The route updates as the load moves to billing.

| Before · 1440px | After · 1440px |
| --- | --- |
| ![Live Logistics broker at 1440px](before-1440-demo.png) | ![Proposed Logistics broker at 1440px](after-1440-demo.png) |

| Before · 390px | After · 390px |
| --- | --- |
| ![Live Logistics broker at 390px](before-390-demo.png) | ![Proposed Logistics broker at 390px](after-390-demo.png) |

## Auto dealership

Mark the Tacoma sold. Check the stock and website counts, then try adding the next truck.

| Before · 1440px | After · 1440px |
| --- | --- |
| ![Live Auto dealership at 1440px](before-1440-dealer.png) | ![Proposed Auto dealership at 1440px](after-1440-dealer.png) |

| Before · 390px | After · 390px |
| --- | --- |
| ![Live Auto dealership at 390px](before-390-dealer.png) | ![Proposed Auto dealership at 390px](after-390-dealer.png) |

## Client Room

Open the notebook entries to follow a kitchen remodel bid. This illustration uses sample information. Client Login still goes to the existing service.

| Before · 1440px | After · 1440px |
| --- | --- |
| ![Live Client Room at 1440px](before-1440-room.png) | ![Proposed Client Room at 1440px](after-1440-room.png) |

| Before · 390px | After · 390px |
| --- | --- |
| ![Live Client Room at 390px](before-390-room.png) | ![Proposed Client Room at 390px](after-390-room.png) |

## Headline and offer

Compare the headline spacing and mobile line breaks. The original films, photography and offer stay in place.

| Before · 1440px | After · 1440px |
| --- | --- |
| ![Live Headline and offer at 1440px](before-1440-hero.png) | ![Proposed Headline and offer at 1440px](after-1440-hero.png) |

| Before · 390px | After · 390px |
| --- | --- |
| ![Live Headline and offer at 390px](before-390-hero.png) | ![Proposed Headline and offer at 390px](after-390-hero.png) |

## Implementation notes

- [Hairline](https://github.com/lucasmarkes/hairline) informed the fine linework and limited motion. The dispatch map and Waco to Dallas skyline are original SVGs.
- [Hallmark](https://github.com/Nutlope/hallmark) informed checks for keyboard focus, readable layout and reduced motion. [Unslop by Damir Sokolovsky](https://github.com/heydamir/unslop) informed the visual review of spacing, type and application details.
- [Astryx](https://github.com/meta/astryx) provides a React component system. The current static site already has reusable CSS variables and Python templates. [21st.dev](https://github.com/21st-dev/magic-mcp) provides hosted component discovery and generation. Neither integration is necessary for these changes.

The review files live only on the review branch. The feature branch contains the localized pages, shared source, original artwork and tests.

