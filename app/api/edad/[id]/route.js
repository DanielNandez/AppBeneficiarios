import { NextResponse } from 'next/server';
import EdadModel from '../../../../models/edadModel';

export async function PUT(request, { params }) {
  try {
    const { id } = await params;
    const { NOMBRE_EDAD } = await request.json();
    await EdadModel.update(id, NOMBRE_EDAD);
    return NextResponse.json({ message: 'Actualizado con éxito' }, { status: 200 });
  } catch (error) {
    return NextResponse.json({ error: 'Error al actualizar' }, { status: 500 });
  }
}

export async function DELETE(request, { params }) {
  try {
    const { id } = await params;
    await EdadModel.delete(id);
    return NextResponse.json({ message: 'Eliminado con éxito' }, { status: 200 });
  } catch (error) {
    return NextResponse.json({ error: 'Error al eliminar' }, { status: 500 });
  }
}