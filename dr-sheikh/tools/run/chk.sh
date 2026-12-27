# chk.sh NNN long|shorts : contact sheets, flash frames, loudness
S=${S:-$HOME/drsheikh-work}; N=$1; D=/home/user/CLAUDE-VIDEO/output/dr-sheikh/ep$N; T=$S/chk$N; mkdir -p $T
L=$(ls $D/*.mp4 | head -1)
if [ "$2" = long ]; then
 ffprobe -v error -show_entries format=duration,size -of csv=p=0 "$L"; e=$(ffprobe -v error -show_entries format=duration -of csv=p=0 "$L" | cut -d. -f1)
 seq 5 10 $e | xargs -P3 -I{} sh -c 'ffmpeg -v error -y -ss {} -i "$1" -frames:v 1 -update 1 -vf scale=240:-1 $2/L$(printf %04d {}).jpg' _ "$L" $T
 ffmpeg -v error -y -pattern_type glob -i "$T/L*.jpg" -vf tile=8x10 -frames:v 1 $T/long.jpg
 i=0; for t in $(grep -o '^([0-9]*, [0-9.]*' $S/r$N.log | cut -d' ' -f2 | head -8); do i=$((i+1)); ffmpeg -v error -y -ss $(python3 -c "print($t-0.1)") -i "$L" -frames:v 4 -vf "scale=320:-1,tile=4x1" $T/F$i.jpg; done
 [ $i -gt 0 ] && ffmpeg -v error -y -pattern_type glob -i "$T/F*.jpg" -vf tile=1x$i -frames:v 1 $T/flash.jpg; echo flashes $i
else
 find $D -name "*.mp4" ! -path "$L" | sort > $T/list; wc -l < $T/list
 cat $T/list | xargs -P3 -I{} sh -c 'b=$(basename "$1" .mp4); echo "$b $(ffprobe -v error -show_entries format=duration -of csv=p=0 "$1") $(ffmpeg -hide_banner -nostats -vn -i "$1" -af ebur128 -f null - 2>&1 | grep "I:" | tail -1)"; for t in 02 14 30; do ffmpeg -v error -y -ss $t -i "$1" -frames:v 1 -update 1 -vf scale=150:-1 "$2/S$b-$t.jpg"; done' _ {} $T | sort
 ffmpeg -v error -y -pattern_type glob -i "$T/S*.jpg" -vf tile=12x3 -frames:v 1 $T/shorts.jpg
fi
