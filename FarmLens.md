# FarmLens

**AI-powered crop disease detection for Nigerian farmers — point your phone at a leaf, get a diagnosis.**

---

## About

FarmLens is a mobile-first application that lets a farmer photograph a crop leaf and receive an instant, on-device diagnosis: the likely disease, a confidence score, a plain-language description of the condition, and a basic management recommendation.

It exists to close a specific gap: Nigeria's agricultural extension system has roughly one officer for every 6,466 farmers (against an FAO-recommended ratio of 1:800), which leaves most smallholders diagnosing crop disease by guesswork. FarmLens turns a device most farmers already carry into a first line of diagnostic support — not a replacement for expert judgement, but something better than a guess.

This app is the practical implementation behind the seminar project *"Development of an AI-Powered Mobile Application for Crop Disease Detection Using Image Processing in Nigeria."*

### Current scope

FarmLens now recognizes **38 classes across all 14 crop species in the PlantVillage dataset** — every crop the underlying dataset supports, not just a Nigerian-prioritized subset:

Apple, Blueberry, Cherry, Corn (Maize), Grape, Orange, Peach, Pepper (bell), Potato, Raspberry, Soybean, Squash, Strawberry, Tomato.

Of these, the ones most relevant to Nigerian agriculture are Maize, Tomato, Pepper, Potato, Soybean, and Orange/Citrus — the others (Apple, Blueberry, Cherry, Grape, Peach, Raspberry, Squash, Strawberry) are temperate crops included only because the dataset covers them, not because they're commonly grown in Nigeria.

**Cassava, yam, and rice — three of Nigeria's biggest staples — are still not covered.** PlantVillage has no data for them at all. Covering those would require sourcing or collecting a separate dataset (see Roadmap).

---

## How it works

1. **Capture** — user photographs a leaf, or uploads an existing photo.
2. **Preprocess** — image is resized to 96×96 and normalized.
3. **Classify** — a trained convolutional neural network returns a predicted class and confidence score.
4. **Recommend** — the app maps the prediction to a description and a basic treatment/management action.

---

## Technical Details

### Model

- **Architecture:** custom compact CNN — 4 convolutional blocks (16 → 32 → 64 → 128 filters), each with batch normalization + ReLU, periodic max-pooling, global average pooling, dropout (0.3), single fully-connected classification head.
- **Parameters:** 151,190 (still small enough for on-device / TensorFlow Lite deployment).
- **Input:** 96×96 RGB images.
- **Training:** from scratch (no pretrained/transfer-learning weights — not downloadable in the offline dev sandbox this was built in), Adam optimizer, lr = 0.001, batch size 32, 6 epochs, cross-entropy loss.
- **Augmentation:** random horizontal flip, random rotation (±15°), brightness/contrast jitter.
- **Training environment:** single CPU core, ~209 seconds total training time.

### Dataset

- **Source:** [PlantVillage dataset](https://github.com/spMohanty/PlantVillage-Dataset) (Mohanty, Hughes & Salathé, 2016) — all 38 available classes.
- **Split:** 60 training / 12 test images per class → 2,280 train / 456 test total.

### Results (on held-out test set)

| Metric | Value |
|---|---|
| Overall accuracy | 38.8% |
| Macro F1-score | 0.35 |

> ⚠️ **Honest number, and a real further drop** from both earlier versions (99.3% at 5 classes, 52.4% at 21 classes). This tracks exactly what you'd expect: 38 classes, several with genuinely subtle visual differences (multiple tomato diseases, several apple/grape diseases), on only 60 training images per class and 6 epochs (kept low to fit compute limits in this environment). Some classes still classify well — Corn Healthy (96% F1), Corn Common Rust and Northern Leaf Blight (both 79-83% F1), Squash Powdery Mildew (74% F1). Several classes — Blueberry Healthy, Cherry Powdery Mildew, Grape Esca, Grape Healthy, Tomato Late Blight, Pepper Healthy — are currently being predicted at 0%, meaning the model isn't distinguishing them from visually similar classes at all.
>
> **This 38-class version is a genuine proof-of-concept that the same small architecture scales to full crop coverage — not a usable classifier yet.** At this class count, the model needs meaningfully more data per class, more training epochs, and very likely a pretrained backbone instead of training from scratch to reach the kind of accuracy that would be safe to put in front of an actual farmer. Full detail (per-class precision/recall, confusion matrix) is in the training artifacts.

### Planned production stack

| Layer | Technology |
|---|---|
| Mobile app | Flutter or React Native (cross-platform, Android-first) |
| On-device inference | TensorFlow Lite |
| Backend (optional, if cloud inference used) | Lightweight REST API for model-serving + usage logging |
| Model training | Python, PyTorch / torchvision |

### Current prototype

The version built so far is a **web-based prototype**, not yet a compiled/installable app:

- The trained PyTorch model + inference logic (image → prediction → description → recommendation) is implemented and tested end-to-end.
- Two interface screens (leaf capture, diagnosis result) have been mocked up using real model output.
- No Android SDK/emulator was available in the development environment, so nothing has been compiled to a native app yet.
- A fully interactive, in-browser version (live camera capture + real predictions via TensorFlow.js) is the next planned step.

---

## Known limitations

- 38 disease classes across all 14 PlantVillage crops — but cassava, yam, and rice, three of Nigeria's biggest staples, still aren't covered because no equivalent labeled dataset was available.
- No "unknown/not a leaf" rejection class — out-of-scope images will still be forced into one of the 38 categories.
- Overall accuracy at 38 classes (38.8%) is not yet usable for real diagnosis — several classes are currently predicted at 0% and need more data/training to become reliable.
- Trained and tested only on curated benchmark images, not local field photos.
- Not yet field-tested with real farmers or validated against extension officer diagnoses.

## Roadmap

- [ ] Increase training data per class and epochs substantially — 38-class accuracy needs real improvement before this is usable
- [ ] Swap the from-scratch CNN for a pretrained backbone (ResNet/EfficientNet/MobileNet transfer learning) — likely necessary at this class count
- [ ] Convert model to TensorFlow Lite for on-device inference
- [ ] Build live in-browser demo (TensorFlow.js)
- [ ] Compile native Flutter/React Native app
- [ ] Source or collect a cassava/yam/rice dataset — none of Nigeria's biggest staples are in PlantVillage
- [ ] Collect and train on local Nigerian field images
- [ ] Pilot test with farmers / extension partners
