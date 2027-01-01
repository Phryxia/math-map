# 삼초점 텐서

# 개요

**삼초점 텐서(trifocal tensor)** 는 같은 장면을 찍은 세 영상 사이의 대응을 적는 $3\times 3\times 3$ 배열이다[^1]. 두 영상에서 [기본 행렬](fundamental-matrix.md)이 하는 일을 세 영상에서 한다[^2]. 세 사진을 나란히 놓고, 두 사진에서 짝지은 점이 셋째 사진의 어디에 찍히는지 알고 싶다고 하자. 기본 행렬 둘로 에피폴라 선 두 개를 그어 그 교점을 잡으면 되지만, 점이 세 카메라 중심을 지나는 평면 위에 있으면 두 선이 겹쳐 교점이 정해지지 않는다[^3]. 삼초점 텐서로는 이런 점도 셋째 영상으로 옮길 수 있다[^4].

# 직관

공간의 직선 하나를 세 영상이 찍으면 영상마다 선 $l$, $l'$, $l''$ 이 나온다. 둘째와 셋째 영상의 선은 각각 그 카메라 중심과 공간의 직선을 담는 평면을 정한다. 두 평면이 만나는 곳이 공간의 직선이고, 그 직선을 첫 카메라로 찍은 선이 $l$ 이다. 그래서 $l'$ 과 $l''$ 에서 $l$ 이 정해진다. 이 대응을 $l'$ 과 $l''$ 에 대한 쌍선형식으로 적은 것이 삼초점 텐서다.

두 영상에서는 선 대응이 카메라에 아무 조건도 주지 않는다. 두 영상의 어느 두 선이든 두 평면이 한 직선에서 만나기 때문이다. 세 영상에서는 셋째 선이 앞의 두 선으로 정해지므로 조건이 생긴다. 선만으로 세 카메라의 관계를 구할 수 있다는 것이 기본 행렬과 다른 점이다[^5].

# 정의

## 카메라와 텐서 성분

영상의 점과 선은 동차 좌표로 적는다. 세 카메라를 다음처럼 둔다[^1].

$$
P=\lbrack I\mid 0\rbrack,\qquad P'=\lbrack A\mid a\_4\rbrack,\qquad P''=\lbrack B\mid b\_4\rbrack
$$

$a\_i$ 와 $b\_i$ 는 행렬 $A$, $B$ 의 $i$ 번째 열이고, $a\_4$ 와 $b\_4$ 는 첫 카메라의 중심이 둘째와 셋째 영상에 찍힌 에피폴 $e'$, $e''$ 이다[^1]. 다음 $3\times 3$ 행렬 셋을 모은 것이 삼초점 텐서다[^1].

$$
T\_i=a\_ib\_4^{\mathsf T}-a\_4b\_i^{\mathsf T}\qquad(i=1,2,3)
$$

성분으로 적으면 $T\_i^{jk}=a\_i^jb\_4^k-a\_4^jb\_i^k$ 이고, $a\_i^j$ 는 $a\_i$ 의 $j$ 번째 성분이다[^5].

## 세 가지 대응

- 선, 선, 선. 세 영상의 선 $l$, $l'$, $l''$ 이 공간의 한 직선에서 나왔으면 $l$ 의 $i$ 번째 성분이 $l'^{\mathsf T}T\_il''$ 에 비례한다[^1].
- 점, 선, 선. 첫 영상의 점 $x$ 와, 둘째와 셋째 영상에서 $x$ 의 대응점을 지나는 선 $l'$, $l''$ 에 대해 다음이 성립한다[^1]. 두 선은 공간의 같은 직선에서 나오지 않아도 되고, 대응점을 지나기만 하면 된다[^6].

$$
l'^{\mathsf T}\Big(\sum\_ix^iT\_i\Big)l''=0
$$

- 점, 점, 점. 세 영상의 대응점 $x$, $x'$, $x''$ 에 대해 다음 $3\times 3$ 행렬이 $0$ 이다[^1]. 여기서 $\lbrack x'\rbrack\_\times$ 는 기본 행렬 문서의 벡터곱 행렬이다.

$$
\lbrack x'\rbrack\_\times\Big(\sum\_ix^iT\_i\Big)\lbrack x''\rbrack\_\times=0
$$

이 식들을 삼중선형 관계(trilinear relations)라 하고, Shashua 가 먼저 적었다[^5][^7].

## 예

세 카메라가 모두 같은 방향을 보고 $x$ 축을 따라 한 칸씩 떨어져 있다고 하자. $A=B=I$, $a\_4=(-1,0,0)$, $b\_4=(-2,0,0)$ 이다. 그러면 $T\_1=a\_1b\_4^{\mathsf T}-a\_4b\_1^{\mathsf T}$ 에서 $a\_1=b\_1=(1,0,0)$ 이므로 $T\_1=-2E\_{11}+E\_{11}=-E\_{11}$ 이다. 여기서 $E\_{jk}$ 는 $(j,k)$ 성분만 $1$ 인 행렬이다. 같은 계산으로 $T\_2=-2E\_{21}+E\_{12}$, $T\_3=-2E\_{31}+E\_{13}$ 이다.

첫 카메라 좌표로 깊이 $Z$ 에 있는 점은 첫 영상의 $x=(u,v,1)$ 에 찍히고, 둘째와 셋째 영상에서는 가로 위치만 $u'=u-1/Z$, $u''=u-2/Z$ 로 바뀐다. 이 두 점을 지나는 세로선 $l'=(1,0,-u')$, $l''=(1,0,-u'')$ 로 점, 선, 선 관계의 좌변을 계산한다. $E\_{jk}$ 를 거친 항은 $l'\_jl''\_k$ 이고, $l'\_2=l''\_2=0$ 이므로 $E\_{21}$ 과 $E\_{12}$ 의 항은 $0$ 이다. 남는 항은 다음과 같다.

$$
l'^{\mathsf T}(uT\_1+vT\_2+T\_3)l''=-u\cdot 1-2\cdot(-u')\cdot 1+1\cdot(-u'')=-u+2u'-u''
$$

$u'$ 과 $u''$ 을 넣으면 $-u+2u-\tfrac2Z-u+\tfrac2Z=0$ 으로 관계가 성립한다. 세로선 $l''$ 을 대응점이 아닌 곳으로 옮기면 $u''$ 이 바뀌어 $0$ 이 되지 않는다. 가로선을 고르면 어떤 높이든 좌변이 $0$ 이 되는데, 가로선이 되돌려 정하는 평면이 모두 세 카메라 중심을 지나는 $x$ 축을 담아 조건이 사라지기 때문이다.

# 성질

## 성분과 자유도

삼초점 텐서의 성분은 $27$ 개이고 규모만 정해진다. 자유도는 $18$ 이다[^8]. 카메라 셋의 자유도 $3\times 11=33$ 에서 장면 전체에 사영변환을 걸어도 영상이 바뀌지 않는 모호성 $15$ 를 뺀 수다[^8]. 그래서 $27-1=26$ 개의 성분 사이에 $26-18=8$ 개의 내부 조건이 있어야 실제 세 카메라에서 나온 텐서가 된다[^8].

## 기본 행렬과 카메라 되찾기

$T\_i$ 마다 왼쪽과 오른쪽의 영벡터 $u\_i$, $v\_i$ 가 있고, 이것들을 행으로 쌓은 행렬의 영공간이 에피폴 $e'$, $e''$ 이다[^5]. 첫째와 둘째 영상의 기본 행렬과 둘째 카메라는 다음과 같다[^1].

$$
F\_{21}=\lbrack e'\rbrack\_\times\lbrack T\_1,T\_2,T\_3\rbrack e'',\qquad P'=\big\lbrack\lbrack T\_1,T\_2,T\_3\rbrack e''\mid e'\big\rbrack
$$

여기서 $\lbrack T\_1,T\_2,T\_3\rbrack e''$ 는 열이 $T\_ie''$ 인 $3\times 3$ 행렬이다. 이렇게 얻은 기본 행렬들은 세 영상에서 서로 어긋나지 않는다[^8].

## 점 전달

두 영상의 대응점 $x$, $x'$ 이 있으면 텐서로 셋째 영상의 대응점을 정한다[^2]. $x'$ 을 지나는 선 $l'$ 을 하나 고르면, 점, 선, 선 관계가 $x''$ 을 지나는 모든 $l''$ 에서 성립하므로 행벡터 $l'^{\mathsf T}\sum\_ix^iT\_i$ 가 $x''$ 에 비례한다. 곧 $x''^k=x^il'\_jT\_i^{jk}$ 다. $l'$ 으로 $x'$ 의 에피폴라 선을 고르면 이 행벡터가 $0$ 이 되므로 다른 선을 고른다. 기본 행렬로 하는 전달 $x''=F\_{31}x\times F\_{32}x'$ 은 점이 세 카메라 중심이 정하는 평면(삼초점 평면) 위에 있거나 세 중심이 한 직선 위에 있으면 실패한다[^3]. 텐서를 쓰는 전달은 세 중심이 한 직선 위에 있고 점도 그 직선 위에 있을 때만 실패한다[^3].

## 선형 계산

점, 점, 점 관계의 아홉 식 가운데 일차독립인 것은 넷이고, 선, 선, 선 관계는 선 대응 하나에 식 둘을 준다[^5]. 그래서 점 대응 $7$ 개나 선 대응 $13$ 개가 있으면 $27$ 개의 성분을 일차방정식으로 구한다[^5]. 섞어 쓰면 선의 수의 두 배와 점의 수의 네 배의 합이 $26$ 이상이면 된다[^5]. 기본 행렬의 8점 알고리즘처럼 좌표의 무게중심을 원점으로 옮기는 정규화를 먼저 한다[^5]. 이렇게 구한 텐서는 잡음 때문에 내부 조건을 만족하지 않을 수 있다[^8].

# 활용

- 선으로 하는 장면 복원. 직선의 대응만으로 세 카메라와 장면을 사영변환의 모호성을 남기고 되찾는다[^5]. 삼초점 텐서를 처음 찾은 것은 선 대응으로 운동을 구한 Spetsakis 와 Aloimonos 의 연구라고 Hartley 는 적는다[^5][^9].
- 교과서. Hartley 와 Zisserman 의 책 15장과 16장이 삼초점 텐서와 그 계산을 다룬다[^2].

[^1]: G. Dubbelman, "Fundamental matrix & Trifocal tensor", 강의 자료, https://staff.fnwi.uva.nl/l.dorst/hz/chap11_13.pdf
[^2]: R. Hartley, A. Zisserman, *Multiple View Geometry in Computer Vision*, 2nd ed., Cambridge University Press (2004), ISBN 978-0-521-54051-3, 제15장 "The Trifocal Tensor", DOI 10.1017/CBO9780511811685.021.
[^3]: "Elements of Computer Vision: Multiple View Geometry", 5절, https://www.3dflow.net/elementsCV/S5.xhtml
[^4]: A. Opsahl, "Multiple-View Geometry", TEK5030 강의 자료, Oslo 대학, https://uio.no/studier/emner/matnat/its/TEK5030/v20/forelesninger/lecture_9_1-multiple-view-geometry.pdf
[^5]: R. I. Hartley, "Lines and points in three views and the trifocal tensor", *International Journal of Computer Vision* 22 (1997), 125–140, DOI 10.1023/A:1007936012022.
[^6]: CSE 252B Lecture 16 "Three View Geometry", UCSD, https://cseweb.ucsd.edu/classes/wi26/cse252B-a/lec16.pdf
[^7]: A. Shashua, "Algebraic functions for recognition", *IEEE Transactions on Pattern Analysis and Machine Intelligence* 17 (1995), 779–789, DOI 10.1109/34.400567.
[^8]: Linköping 대학, "Geometry in Computer Vision" Lecture 5A(2010), https://www.cvl.isy.liu.se/education/graduate/geometry2010/lectures/Lecture5A.pdf
[^9]: M. E. Spetsakis, Y. Aloimonos, "Structure from motion using line correspondences", *International Journal of Computer Vision* 4 (1990), 171–183, DOI 10.1007/BF00054994.

# 연관 문서

## 선수지식

- [기본 행렬](fundamental-matrix.md)

## 더 알아보기

아직 연결한 문서가 없다.

#linear_algebra #algorithms #optimization
