(()=>{"use strict";module.exports=[2641,a=>{return a.a(async(b,c)=>{try{var d=a.i(12e3),e=b([d]);[d]=e.then?(await e)():e;a.s(["f",0,async(a,b)=>{let c=await (async a=>{try{let b=await d.f.query("SELECT id FROM artist WHERE spotify_id = $1",[a]);if(0===b.rows.length)return null;return b.rows[0].id}catch(a){throw console.error("Error retrieving artist by Spotify ID:",a),Error("Database error while retrieving artist.")}})(a);if(c)return console.log(`Artist found. Returning existing artist ID: ${c}`),c;{let c=await (async(a,b)=>{try{return(await d.f.query("INSERT INTO artist (spotify_id, name) VALUES ($1, $2) RETURNING id",[a,b])).rows[0].id}catch(a){throw console.error("Error inserting new artist:",a),Error("Database error while inserting new artist.")}})(a,b);return console.log(`Artist not found. Added new artist with ID: ${c}`),c}}]),c()}catch(a){c(a)}},!1)},57426,a=>{return a.a(async(b,c)=>{try{var d=a.i(12e3),e=b([d]);[d]=e.then?(await e)():e,a.s(["f",0,async a=>{if(!a||0===a.length)return[];let b=a.map(a=>`('${a.replace(/'/g,"''")}')`).join(", "),c=await d.f.query(`INSERT INTO genre (name)
     VALUES ${b}
     ON CONFLICT (name) DO NOTHING
     RETURNING id`),e=await d.f.query("SELECT id FROM genre WHERE name = ANY($1::text[])",[a]);return[...c.rows.map(a=>a.id),...e.rows.map(a=>a.id)]}]),c()}catch(a){c(a)}},!1)},84921,a=>{return a.a(async(b,c)=>{try{var d=a.i(2641),e=a.i(57426),f=a.i(12e3),g=b([d,e,f]);[d,e,f]=g.then?(await g)():g,a.s(["$",0,async()=>{let a=await f.f.connect();try{return(await a.query(`SELECT track.id, track.name, genre.name AS genre_name, artist.name as artist_name, track.played_at, track.spotify_id, track.track_length
       FROM track 
       JOIN artist ON track.fk_artist = artist.id 
       LEFT JOIN genre ON track.fk_genre = genre.id
       ORDER BY track.played_at DESC`)).rows}catch(a){throw console.error("Error fetching tracks from database",a),a}finally{a.release()}},"K",0,async(a=15)=>{let b=`
    SELECT name, COUNT(*)::int AS play_count
    JOIN artist ON track.fk_artist = artist.id
    FROM track
    GROUP BY spotify_id, name
    ORDER BY play_count DESC
    LIMIT $1;
  `;return(await f.f.query(b,[a])).rows},"s",0,async(a,b,c,g,h,i,j)=>{if((await f.f.query("SELECT id FROM track WHERE spotify_id = $1 AND played_at = $2 LIMIT 1",[h,j])).rows.length>0)return;let k=await (0,d.f)(g,c),l=b.length>0?await (0,e.f)(b):[],m=l.length>0?l[0]:null,n=`
    INSERT INTO track (name, fk_genre, fk_artist, played_at, spotify_id, track_length)
    VALUES ($1, $2, $3, $4, $5, $6);
  `;await f.f.query(n,[a,m,k,j,h,i])}]),c()}catch(a){c(a)}},!1)}];})()

//# sourceMappingURL=lib_db_09ex9i58yenzm._.js.map