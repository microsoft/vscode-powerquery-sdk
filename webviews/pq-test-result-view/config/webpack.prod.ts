/**
 * Copyright (c) Microsoft Corporation.
 *
 * Licensed under the MIT license found in the
 * LICENSE file in the root of this projects source tree.
 */

import type { Configuration } from "webpack";
import { merge } from "webpack-merge";

import "./environment.production";
import paths from "./paths";
import commonConfig from "./webpack.common";

const productionConfig: Configuration = {
    mode: "production",
    output: {
        path: paths.appBuild,
        filename: "[name].js",
    },
};

export default merge(commonConfig, productionConfig);
