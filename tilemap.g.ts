// Auto-generated code. Do not edit.
namespace myTiles {
    //% fixedInstance jres blockIdentity=images._tile
    export const transparency16 = image.ofBuffer(hex``);

    helpers._registerFactory("tilemap", function(name: string) {
        switch(helpers.stringTrim(name)) {
            case "level1":
            case "level1":return tiles.createTilemap(hex`100010000c010c0c010c0c0c0c010b0b0c0b0b0b010c0c010c0c0c010c010c0b0c01010c0c0b0607070707070707070707080c0c0c0b020a0a0a0a0a0a0a0a0a0a030b0b0c0b020a0a0a0a0a0a0a0a0a0a030b0b0c01020a0a0a0a0a0a0a0a0a0a030c0c0c0b020a0a0a0a0a0a0a0a0a0a030c010c0b020a0a0a0a0a0a0a0a0a0a030c0c0c0c020a0a0a0a0a0a0a0a0a0a030c0b0c0c020a0a0a0a0a0a0a0a0a0a030c0b0c01020a0a0a0a0a0a0a0a0a0a03010c0b0c020a0a0a0a0a0a0a0a0a0a030c0c0b01020a0a0a0a0a0a0a0a0a0a030c010c0c0405050505050505050505090c0c0c0c0c0c0b0b010c0b0b0b0c010c0c010c010c010b0b0c0c0c0c010c0c010c0c`, img`
. . . . . . . . . . . . . . . . 
. . . . . . . . . . . . . . . . 
. . . . . . . . . . . . . . . . 
. . . . . . . . . . . . . . . . 
. . . . . . . . . . . . . . . . 
. . . . . . . . . . . . . . . . 
. . . . . . . . . . . . . . . . 
. . . . . . . . . . . . . . . . 
. . . . . . . . . . . . . . . . 
. . . . . . . . . . . . . . . . 
. . . . . . . . . . . . . . . . 
. . . . . . . . . . . . . . . . 
. . . . . . . . . . . . . . . . 
. . . . . . . . . . . . . . . . 
. . . . . . . . . . . . . . . . 
. . . . . . . . . . . . . . . . 
`, [myTiles.transparency16,sprites.castle.tileGrass2,sprites.castle.tilePath4,sprites.castle.tilePath6,sprites.castle.tilePath7,sprites.castle.tilePath8,sprites.castle.tilePath1,sprites.castle.tilePath2,sprites.castle.tilePath3,sprites.castle.tilePath9,sprites.castle.tilePath5,sprites.castle.tileGrass1,sprites.castle.tileGrass3], TileScale.Sixteen);
        }
        return null;
    })

    helpers._registerFactory("tile", function(name: string) {
        switch(helpers.stringTrim(name)) {
            case "transparency16":return transparency16;
        }
        return null;
    })

}
// Auto-generated code. Do not edit.
