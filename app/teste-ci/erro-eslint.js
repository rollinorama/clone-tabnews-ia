import { useState } from "react";

export function useErroProposital(ativo) {
  if (ativo) {
    useState(null);
  }
}
