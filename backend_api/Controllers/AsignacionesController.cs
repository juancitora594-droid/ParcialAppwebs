using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using backend_api.Data;
using backend_api.Models;

namespace backend_api.Controllers
{
    [Route("api/[controller]")]
    [ApiController]
    public class AsignacionesController : ControllerBase
    {
        private readonly AppDbContext _context;

        public AsignacionesController(AppDbContext context)
        {
            _context = context;
        }

        [HttpGet]
        public async Task<ActionResult<IEnumerable<Asignacion>>> GetAsignaciones()
        {
            return await _context.Asignaciones
                .Include(a => a.Empleado)
                .Include(a => a.Departamento)
                .ToListAsync();
        }

        [HttpGet("{id}")]
        public async Task<ActionResult<Asignacion>> GetAsignacion(int id)
        {
            var asignacion = await _context.Asignaciones
                .Include(a => a.Empleado)
                .Include(a => a.Departamento)
                .FirstOrDefaultAsync(a => a.AsignacionId == id);

            if (asignacion == null) return NotFound();
            return asignacion;
        }

        [HttpPost]
        public async Task<ActionResult<Asignacion>> PostAsignacion(Asignacion asignacion)
        {
            // Regla de Negocio: Un empleado no puede estar en dos departamentos al mismo tiempo (Estado Activo)
            if (asignacion.Estado == "Activo")
            {
                var empleadoYaAsignado = await _context.Asignaciones
                    .AnyAsync(a => a.EmpleadoId == asignacion.EmpleadoId && a.Estado == "Activo");

                if (empleadoYaAsignado)
                {
                    return BadRequest(new { message = "El empleado ya pertenece a un departamento de forma Activa." });
                }
            }

            _context.Asignaciones.Add(asignacion);
            await _context.SaveChangesAsync();

            await _context.Entry(asignacion).Reference(a => a.Empleado).LoadAsync();
            await _context.Entry(asignacion).Reference(a => a.Departamento).LoadAsync();

            return CreatedAtAction(nameof(GetAsignacion), new { id = asignacion.AsignacionId }, asignacion);
        }

        [HttpPut("{id}")]
        public async Task<IActionResult> PutAsignacion(int id, Asignacion asignacion)
        {
            if (id != asignacion.AsignacionId) return BadRequest();

            // Regla de Negocio: Validar en caso de que se esté marcando como Activo o cambiando de empleado
            if (asignacion.Estado == "Activo")
            {
                var empleadoYaAsignado = await _context.Asignaciones
                    .AnyAsync(a => a.EmpleadoId == asignacion.EmpleadoId 
                                && a.Estado == "Activo" 
                                && a.AsignacionId != id); // Excluir la asignación actual que se está editando

                if (empleadoYaAsignado)
                {
                    return BadRequest(new { message = "El empleado ya pertenece a un departamento de forma Activa." });
                }
            }

            _context.Entry(asignacion).State = EntityState.Modified;

            try
            {
                await _context.SaveChangesAsync();
            }
            catch (DbUpdateConcurrencyException)
            {
                if (!_context.Asignaciones.Any(e => e.AsignacionId == id))
                    return NotFound();
                throw;
            }
            return NoContent();
        }

        [HttpDelete("{id}")]
        public async Task<IActionResult> DeleteAsignacion(int id)
        {
            var asignacion = await _context.Asignaciones.FindAsync(id);
            if (asignacion == null) return NotFound();

            _context.Asignaciones.Remove(asignacion);
            await _context.SaveChangesAsync();
            return NoContent();
        }
    }
}
