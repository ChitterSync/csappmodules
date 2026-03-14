import type { ComponentType } from "react";

export type ModuleManifest = {
  id: string;
  name: string;
  version: string;
  description: string;
  icon: string;
  author: string;
  sizeMB: number;
  tags: string[];
  official: boolean;
  recommended: boolean;
  offlineSupport: boolean;
  estimatedStorageMB: number;
  installedStorageMB: {
    app: number;
    data: number;
  };
  kind: "app" | "plugin" | "library" | "external-plugin";
  source: string;
  dependencyAppId?: string;
  publisher: string;
  downloadUrl: string;
  checksumSha256: string;
};

export type ModuleDefinition<TProps = object> = {
  manifest: ModuleManifest;
  Component: ComponentType<TProps>;
};

export function defineModule<TProps = object>(definition: ModuleDefinition<TProps>): ModuleDefinition<TProps> {
  return definition;
}
