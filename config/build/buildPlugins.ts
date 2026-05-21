import HTMLWebpackPlugin from "html-webpack-plugin";
import path from "path";
import webpack, { DefinePlugin } from "webpack";
import { BuildOptions, BuildPaths } from "./types/config";
import MiniCssExtractPlugin from "mini-css-extract-plugin";
import { BundleAnalyzerPlugin } from "webpack-bundle-analyzer";
import ReactRefreshWebpackPlugin from "@pmmmwh/react-refresh-webpack-plugin";
import CircularDependencyPlugin from "circular-dependency-plugin";
import ForkTsCheckerWebpackPlugin from "fork-ts-checker-webpack-plugin";

export function buildPlugins({
  paths,
  isDev,
}: BuildOptions): webpack.WebpackPluginInstance[] {
  return [
    new HTMLWebpackPlugin({
      template: paths.html,
    }),
    new webpack.ProgressPlugin(),
    new MiniCssExtractPlugin({
      filename: "css/[name].[contenthash:8].css",
      chunkFilename: "css/[name].[contenthash:8].css",
    }),
    new webpack.DefinePlugin({
      __IS_DEV__: JSON.stringify(isDev),
      __PROJECT__: JSON.stringify("frontend"),
      __API__: JSON.stringify("http://localhost:8000/"),
    }),
    new BundleAnalyzerPlugin({
      openAnalyzer: false,
    }),
    new ReactRefreshWebpackPlugin(),
    new ForkTsCheckerWebpackPlugin({
      //Этот плагин запускает проверку TypeScript (типы, синтаксис) в отдельном процессе (fork),
      //чтобы не замедлять сборку Webpack.
      typescript: {
        diagnosticOptions: {
          semantic: true,
          syntactic: true,
        },
        mode: "write-references",
      },
    }),
    //кольцевые зависимости-много ошибок поэтому отключила
    //   new CircularDependencyPlugin({
    //     exclude: /node_modules/,
    //     failOnError: true,
    // }),
  ];
}
