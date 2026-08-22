import { Breadcrumb } from "@/components/parts/breadcrumb/Breadcrumb";
import { ApiSampleViewer } from "@/components/parts/api/ApiSampleViewer";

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
