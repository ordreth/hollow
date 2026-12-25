{
  inputs.nixpkgs.url = "github:NixOS/nixpkgs/nixos-unstable";

  outputs = { nixpkgs, ... }:
    let
      inherit (nixpkgs) lib;
      each = f: lib.genAttrs [ "x86_64-linux" "aarch64-linux" ] (system: f nixpkgs.legacyPackages.${system});
    in
    {
      devShells = each (pkgs:
        let
          # Each file in nix/shell.d is a function of pkgs returning { packages, buildInputs, env }.
          parts = map (file: import (./nix/shell.d + "/${file}") pkgs) (lib.attrNames (builtins.readDir ./nix/shell.d));
          collect = key: lib.concatMap (part: part.${key} or [ ]) parts;
          env = lib.foldl' (all: part: all // (part.env or { })) { } parts;
        in
        {
          default = pkgs.mkShell (env // {
            packages = collect "packages";
            buildInputs = collect "buildInputs";
          });
        });
    };
}
