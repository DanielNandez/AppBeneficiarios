import { NextResponse } from 'next/server';
import SexoModel from '../../../../models/sexoModel';

export async function PUT(request, { params }) {
  try {
    const { id } = await params;
    const { NOMBRE_SEXO } = await request.json();
    await SexoModel.update(id, NOMBRE_SEXO);
    return NextResponse.json({ message: 'Actualizado con éxito' }, { status: 200 });
  } catch (error) {
    return NextResponse.json({ error: 'Error al actualizar' }, { status: 500 });
  }
}

export async function DELETE(request, { params }) {
  try {
    const { id } = await params;
    await SexoModel.delete(id);
    return NextResponse.json({ message: 'Eliminado con éxito' }, { status: 200 });
  } catch (error) {
    return NextResponse.json({ error: 'Error al eliminar' }, { status: 500 });
  }
}