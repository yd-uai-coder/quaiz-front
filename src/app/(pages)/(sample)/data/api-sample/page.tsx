import { Breadcrumb } from "@/components/ui/primitives/Breadcrumb";
import { ApiSampleViewer } from "./ApiSampleViewer";

export default function ApiSamplePage() {
  return (
    <>
      <Breadcrumb
        pageTitle="APIデータ取得サンプル"
        description="バックエンドAPIのGET系エンドポイントをhook/store経由で取得し、結果を確認するサンプルです。"
      />
      <ApiSampleViewer />
    </>
  );
}
