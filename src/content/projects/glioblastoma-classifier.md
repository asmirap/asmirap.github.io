---
title: "Glioblastoma cell-type classifier"
description: "Single-cell machine learning · Intel AI for Youth"
date: "2026-01-01"
detailPage: true
---

As part of Intel’s AI for Youth program in Japan, I led a team studying whether we could identify malignant cells in glioblastoma samples using gene expression data.

<img src="/glioblastoma-umap.png" alt="UMAP of 338,564 cells colored by cell type, with malignant cells shown in orange." width="1646" height="1192" style="width: 100%; height: auto; border-radius: 8px;" />

## Building the reference dataset

I combined public single-cell RNA sequencing datasets into a reference atlas of hundreds of thousands of cells. We used Python to split the data into five folds, keeping the proportion of each cell type consistent.

## What we found

The pretrained scGPT model never assigned the label “malignant.” Fine-tuning on the full dataset exceeded our computing resources, so we reduced the sample size.

On the fifth fold, the fine-tuned model classified **832 of 1,000 cells correctly**. All 168 errors were false positives. That result describes one small sample. We’d need to test on unseen tumors to know how well the model generalizes.
