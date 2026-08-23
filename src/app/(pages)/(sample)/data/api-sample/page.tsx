import { Breadcrumb } from "@/components/ui/molecules/Breadcrumb";
import { ApiSampleViewer } from "@/components/ui/organisms/ApiSampleViewer";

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
