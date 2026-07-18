import { NextResponse } from "next/server";
import { hapusPelanggan } from "@/lib/store";

// DELETE /api/pelanggan/[id] -> INPUT: id pelanggan pada URL.
// OUTPUT: status berhasil/tidak.
export async function DELETE(request, { params }) {
  const { id } = await params;
  await hapusPelanggan(id);
  return NextResponse.json({ success: true });
}
