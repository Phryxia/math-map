# 사상류군

# 개요

**사상류군(mapping class group)** 은 곡면의 방향 보존 자기 미분동형을 동위 관계로 나눈 군이다. 토러스를 자기 자신으로 보내는 미분동형은 무한히 많고 연속으로 움직일 수 있는데, 연속으로 이어지는 것을 같은 것으로 세면 방향을 보존하는 것은 [행렬식](determinants.md)이 $1$ 인 정수 성분 $2\times 2$ [행렬](matrices.md)만큼 남는다. 사상류군은 이렇게 곡면의 대칭을 연속 변형을 빼고 세는 군이고, 종수 $g$ 의 곡면에서는 단순 닫힌 곡선을 따라 한 바퀴 비트는 사상 유한 개로 생성된다.

# 직관

[곡면](classification-of-surfaces.md)을 자기 자신으로 보내는 미분동형은 무한히 많고 연속적으로 움직일 수 있다. 연속으로 이어지는 것을 같은 것으로 세면 몇 개가 남는지 토러스 $T=\mathbb R^2/\mathbb Z^2$ 에서 계산할 수 있다.

미분동형 $f\colon T\to T$ 는 [기본군](fundamental-group.md) $\pi_1(T)=\mathbb Z^2$ 에 자기동형을 준다. 기저 $(1,0)$ 과 $(0,1)$ 의 상을 적으면 정수 성분의 가역행렬 하나, 곧 $\mathrm{GL}(2,\mathbb Z)$ 의 원소다. $f$ 를 연속으로 움직이면 이 행렬의 성분은 정수인 채로 연속으로 변해야 하므로 변하지 않는다.

거꾸로 $\mathrm{GL}(2,\mathbb Z)$ 의 각 행렬은 $\mathbb R^2$ 의 선형 사상으로 $T$ 의 미분동형을 주고, 행렬이 다르면 기본군에 주는 자기동형이 달라 연속으로 이어지지 않는다. 방향을 보존하는 것으로 제한하면 행렬식이 $1$ 이다. 따라서 남는 것은 $\mathrm{SL}(2,\mathbb Z)$ 다.

종수 $2$ 이상에서는 기본군이 아벨이 아니므로 기저의 상을 행렬로 적을 수 없고, 자기동형군 자체를 봐야 한다. 이때 내부 자기동형은 기점을 옮기는 것에서 나와 미분동형의 동위류를 바꾸지 않으므로 몫을 취한다. 남는 군이 외부 자기동형군이고, 토러스에서 $\mathrm{SL}(2,\mathbb Z)$ 가 나온 계산이 이 군의 특수한 경우다.

# 정의

$S$ 를 방향을 준 닫힌 곡면이라 하자. 방향 보존 미분동형들의 군 $\mathrm{Diff}^+(S)$ 를 isotopy 로 묶은 다음 군을 사상류군이라 한다.

$$
\mathrm{Mod}(S)=\pi_0(\mathrm{Diff}^+(S))=\mathrm{Diff}^+(S)/\mathrm{Diff_0}(S)
$$

$\mathrm{Diff_0}(S)$ 는 항등사상과 동위인 미분동형들이고 정규부분군이다. 합성이 군 연산이다. 종수 $g$ 의 닫힌 곡면을 $S_g$ 로 적는다.

- 직관의 계산으로 $\mathrm{Mod}(T)\cong\mathrm{SL}(2,\mathbb Z)$ 다.
- $\mathrm{Mod}(S^2)$ 는 자명군이다. 구면의 방향 보존 미분동형은 모두 항등사상과 isotopy 로 이어진다(Smale).

## Dehn 비틀림

$c$ 를 $S$ 의 단순 닫힌 곡선이라 하자. $c$ 의 원환 영역(annulus) 근방을 $S^1\times\lbrack 0,1\rbrack$ 로 보고 그 위에서 $(\theta,t)\mapsto(\theta+2\pi t,t)$ 로 보내고 근방 밖에서 항등인 미분동형을 $c$ 를 따른 **Dehn 비틀림(Dehn twist)** $T_c$ 라 한다. 근방 밖이 항등이므로 $T_c$ 는 $c$ 와 만나지 않는 곡선을 움직이지 않는다.

$T_c$ 의 류는 $c$ 의 isotopy 류로만 정해진다.

- 토러스 $T$ 에서 $(1,0)$ 방향의 원 $c$ 를 따른 $T_c$ 는 $(0,1)$ 방향의 원을 $(1,1)$ 방향으로 보내고, 첫 행이 $(1,1)$, 둘째 행이 $(0,1)$ 인 행렬에 대응한다.
- $c$ 가 원판의 경계이면 $T_c$ 는 그 원판 안에서 항등사상과 isotopy 로 이어지므로 항등류다.

# 성질

## Dehn–Nielsen–Baer 정리

$g\ge 1$ 이면 $\mathrm{Mod}(S_g)$ 는 기본군의 외부 자기동형군 가운데 방향을 보존하는 지표 $2$ 부분군 $\mathrm{Out}^+$ 와 동형이다[^1]. 식으로 적으면 다음 동형이다.

$$
\mathrm{Mod}(S_g)\cong\mathrm{Out}^+(\pi_1(S_g))
$$

증명은 미분동형에 기본군의 자기동형을 대응시키는 데서 시작한다. 이 대응은 준동형이고, 기점의 선택이 내부 자기동형만큼의 차이를 주므로 외부 자기동형군으로 간다. 단사성은 기본군에 항등을 주는 미분동형이 보편덮개에서 항등과 동위임을 보여서 얻는다. 전사성은 $\pi_1(S_g)$ 의 자기동형이 보편덮개의 경계인 원에 동형사상을 주고, 그 동형사상을 안으로 확장하면 미분동형이 된다는 것이다. 지표 $2$ 는 방향을 뒤집는 것을 뺀 몫이다.

## 생성원

$g\ge 2$ 이면 $\mathrm{Mod}(S_g)$ 는 Dehn 비틀림 $3g-1$ 개로 생성되고(Lickorish), $2g+1$ 개로도 생성된다(Humphries)[^2]. 생성원으로 잡는 곡선은 종수마다 손잡이를 지나는 곡선과 손잡이를 묶는 곡선이다. 사상류군은 유한 생성이지만 $g\ge 2$ 이면 무한군이다.

## Nielsen–Thurston 분류

$\mathrm{Mod}(S_g)$ 의 각 원소는 다음 세 종류 중 하나다[^3].

- 주기적(periodic): 어떤 멱이 항등류다.
- 환원 가능(reducible): 서로 만나지 않는 단순 닫힌 곡선들의 모임을 보존한다.
- 의사 Anosov(pseudo-Anosov): 두 횡단 측도엽층(measured foliation)을 보존하고 한쪽을 $\lambda\gt 1$ 배, 다른 쪽을 $1/\lambda$ 배 늘인다.

$\lambda$ 는 대수적 정수이고 그 원소의 늘임률이다. 토러스에서는 $\mathrm{SL}(2,\mathbb Z)$ 원소의 대각합의 절댓값이 $2$ 보다 작으면 주기적, $2$ 이면 환원 가능, $2$ 보다 크면 의사 Anosov 다. 대각합이 $\pm 2$ 인 것 중 $\pm I$ 는 주기적이기도 하다.

## Teichmüller 공간 위의 작용

$\mathrm{Mod}(S_g)$ 는 [Teichmüller 공간](teichmuller-space.md) $\mathcal T_g$ 에 표시를 바꾸는 것으로 작용하고, 이 작용은 고유 불연속이다. 유한 위수 원소가 고정점을 가질 수 있으므로 작용은 자유롭지 않다. Bers 는 이 작용에서 원소가 점을 옮기는 거리의 하한을 [Teichmüller 정리](teichmuller-theorem.md)로 계산해 Nielsen–Thurston 분류를 증명했다.

# 활용

- $\mathcal T_g$ 를 이 작용으로 나눈 몫이 [곡선의 모듈라이 공간](moduli-of-curves.md)이고, 고정점을 갖는 유한 위수 원소가 몫의 오비폴드 특이점을 준다.
- 원 위의 곡면다발은 $\mathrm{Mod}(S_g)$ 의 원소 하나로 분류되고, 그 원소가 의사 Anosov 일 때 다발의 전체공간이 쌍곡 $3$ 차원 다양체다(Thurston).
- 단순 닫힌 곡선의 isotopy 류를 정점으로 하고 만나지 않는 것을 변으로 하는 곡선 복합체(curve complex)에 $\mathrm{Mod}(S_g)$ 가 작용한다. Harer 는 이 작용으로 사상류군의 가상 코호몰로지 차원을 계산했다.

[^1]: M. Dehn, "Die Gruppe der Abbildungsklassen", Acta Mathematica **69** (1938), 135–206. Nielsen 의 증명은 J. Nielsen, "Untersuchungen zur Topologie der geschlossenen zweiseitigen Flächen", Acta Mathematica **50** (1927), 189–358.

[^2]: W. B. R. Lickorish, "A Finite Set of Generators for the Homeotopy Group of a 2-Manifold", Proceedings of the Cambridge Philosophical Society **60** (1964), 769–778. Lickorish 는 Dehn 비틀림 3g−1 개로 생성됨을 보였고, 생성원 수를 2g+1 로 줄인 것은 S. Humphries, "Generators for the Mapping Class Group", in Topology of Low-Dimensional Manifolds, Lecture Notes in Mathematics **722** (1979), 44–47.

[^3]: W. P. Thurston, "On the Geometry and Dynamics of Diffeomorphisms of Surfaces", Bulletin of the American Mathematical Society **19** (1988), 417–431.

# 연관 문서

## 선수지식

- [곡면의 분류](classification-of-surfaces.md)

## 더 알아보기

- [곡선의 모듈라이 공간](moduli-of-curves.md)

#topology #group_theory #complex_analysis #differential_geometry
