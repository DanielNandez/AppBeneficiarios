// app/api/localidades/[id]/route.js
import { NextResponse } from 'next/server';
import LocalidadModel from '../../../../models/localidadModel';

export async function PUT(request, { params }) {
  try {
    const { id } = await params;
    const { NOMBRE_LOCALIDAD } = await request.json();
    await LocalidadModel.update(id, NOMBRE_LOCALIDAD);
    return NextResponse.json({ message: 'Actualizado con éxito' }, { status: 200 });
  } catch (error) {
    return NextResponse.json({ error: 'Error al actualizar' }, { status: 500 });
  }
}

export async function DELETE(request, { params }) {
  try {
    const { id } = await params;
    await LocalidadModel.delete(id);
    return NextResponse.json({ message: 'Eliminado con éxito' }, { status: 200 });
  } catch (error) {
    return NextResponse.json({ error: 'Error al eliminar' }, { status: 500 });
  }
}