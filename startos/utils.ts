// Constants and helper functions shared across this package's startos/ code.
export const dshPort = 4200 // dsh web, loopback-only inside the container
export const proxyPort = 4201 // web-proxy, the port the interface binds
export const webuiHostId = 'webui'
export const webuiInterfaceId = 'webui'
export const uiUsername = 'admin'

/**
 * The path where a shared volume is mounted inside the subcontainer.
 * Volume names are unique single-folder names from StartOS, used verbatim.
 */
export function sharedVolumePath(name: string): string {
  return `/mnt/volumes/${name}`
}
