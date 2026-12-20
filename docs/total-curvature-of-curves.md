# 곡선의 전곡률

# 개요

**곡선의 전곡률(total curvature of a curve)** 은 곡선을 따라가는 동안 진행 방향이 돌아간 각을 모두 더한 값이다. 운동장의 직사각형 경로를 한 바퀴 돌면 모퉁이마다 $90^\circ$ 씩 네 번 돌아 처음 방향으로 돌아온다. 공간에서 끈을 매듭지은 채 양 끝을 이으면, 이 고리를 따라가는 동안 방향은 한 바퀴보다 얼마나 더 돌아야 하는가. 전곡률은 방향이 돈 양을 수 하나로 재고, 닫힌 곡선과 매듭진 곡선에서 이 수의 하한을 준다.

# 직관

직사각형 경로는 곧은 변에서 방향이 그대로이고 모퉁이 네 곳에서만 $\pi/2$ 씩 돈다. 돈 각을 더하면 $2\pi$ 다. 반지름 $r$ 인 원은 길이 $2\pi r$ 동안 곡률 $1/r$ 로 고르게 돌므로, 곡률에 길이를 곱한 값이 역시 $2\pi$ 다.

진행 방향을 단위 벡터로 적고 그 벡터의 끝을 단위구면 위에 찍어 간다. 원을 따라가면 방향 벡터의 끝은 구면의 대원 하나를 한 바퀴 돌고, 그 대원의 길이가 $2\pi$ 다. 방향이 돈 양은 방향 벡터의 끝이 구면 위에서 지나간 길이다.

# 정의

$\gamma:\lbrack 0,L\rbrack\to\mathbb R^3$ 이 [호길이로 매개화](arc-length.md)된 닫힌 곡선이고 $T=\gamma'$ 가 단위접벡터, $\kappa=\Vert T'\Vert$ 가 [곡률](curvature.md)이다. 전곡률은 다음 적분이다.

$$
K(\gamma)=\int_0^L\kappa(s)\thinspace ds
$$

반지름 $r$ 인 원에서 $K=(1/r)\cdot 2\pi r=2\pi$ 다.

단위구면 $S^2$ 위의 곡선 $s\mapsto T(s)$ 를 $\gamma$ 의 **접선 지표(tangent indicatrix)** 라 한다. 그 속력이 $\Vert T'\Vert=\kappa$ 이므로 $K(\gamma)$ 는 접선 지표의 길이와 같다. 원의 접선 지표는 대원이다.

꺾은선으로 된 닫힌 곡선은 꼭짓점마다 들어오는 방향과 나가는 방향 사이의 각을 더한 값을 전곡률로 둔다. 직관 절의 직사각형에서 이 값은 $4\cdot\pi/2=2\pi$ 다.

# 성질

## Fenchel 정리

닫힌 공간 곡선의 전곡률은 $2\pi$ 이상이고, 등호는 곡선이 평면 위의 볼록 곡선일 때만 성립한다[^1]. 이것을 **Fenchel 정리(Fenchel's theorem)** 라 한다.

증명은 높이 함수에서 시작한다. 단위벡터 $u$ 에 대해 $\langle\gamma,u\rangle$ 는 곡선 위의 높이이고 그 도함수가 $\langle T,u\rangle$ 다. 곡선이 닫혀 있으므로 높이는 최대와 최소를 갖고, 그래서 $\langle T,u\rangle$ 는 적어도 두 번 $0$ 이 된다. 곧 접선 지표는 $u$ 에 수직인 모든 대원과 적어도 두 번 만난다.

구면 위 곡선 $C$ 의 길이 $\ell(C)$ 는 $C$ 가 대원 $u^\perp$ 와 만나는 횟수 $n(u)$ 로 다음 식처럼 적힌다. 이것은 [Crofton 공식](crofton-formula.md)의 구면 판본이다.

$$
\ell(C)=\frac14\int_{S^2}n(u)\thinspace dA(u)
$$

$n(u)\ge 2$ 를 넣으면 길이는 $1/4$ 에 $2$ 와 $4\pi$ 를 곱한 $2\pi$ 이상이다.

## Fáry–Milnor 정리

매듭진 닫힌 곡선의 전곡률은 $4\pi$ 보다 크다[^2][^3]. 이것을 **Fáry–Milnor 정리(Fáry–Milnor theorem)** 라 한다. [매듭 불변량](knot-invariants.md)에서처럼 매듭(knot)은 공간의 단순 닫힌 곡선이고, 자기 자신과 만나지 않게 움직여 원으로 바꿀 수 있는 매듭을 풀린 매듭(unknot)이라 한다.

증명은 Fenchel 정리의 평균 논법을 다시 쓰는 데서 시작한다. Fenchel 정리의 증명에서 $n(u)$ 는 높이 함수 $\langle\gamma,u\rangle$ 의 임계점 수이고, 구면 Crofton 공식으로 $n(u)$ 의 평균은 $4K/(4\pi)=K/\pi$ 다. $K\lt 4\pi$ 이면 평균이 $4$ 보다 작으므로 $n(u)\le 3$ 인 방향 $u$ 가 있다. 최대와 최소가 번갈아 나오므로 $n(u)$ 는 짝수이고, 그래서 $n(u)=2$ 다.

그 방향의 높이는 최대 하나와 최소 하나만 가지므로 곡선은 올라가는 호와 내려가는 호 두 개로 나뉜다. 이런 곡선은 높이마다 수평면과 두 점에서 만나고, 그 두 점을 잇는 선분들을 모으면 곡선이 경계인 원판이 되어 풀린 매듭이다. $K=4\pi$ 인 경우는 Milnor 가 따로 다루어 같은 결론을 얻었다[^3].

## 꼭짓점 수와 견주기

볼록 평면 곡선은 전곡률이 $2\pi$ 이므로 Fenchel 정리의 등호 경우다. 이런 곡선의 곡률이 극값을 갖는 점의 수는 [네 꼭짓점 정리](four-vertex-theorem.md)로 넷 이상이다.

# 활용

- 매듭의 교량수(bridge number). 매듭 유형 $\mathcal K$ 를 나타내는 곡선들의 전곡률 하한은 $2\pi b(\mathcal K)$ 다. 여기서 $b(\mathcal K)$ 는 높이 함수의 극대 수를 그 유형 안에서 가장 작게 한 값이다[^3]. 증명은 Fáry–Milnor 정리와 같이 구면 Crofton 공식으로 평균을 낸다. 세잎 매듭은 교량수가 $2$ 이므로 전곡률 하한이 $4\pi$ 다.
- 극소곡면. 경계 곡선의 전곡률이 $4\pi$ 이하이면 그 곡선을 경계로 하는 [극소곡면](minimal-surfaces.md)은 위상 유형과 관계없이 자기 자신과 만나지 않는다. Fáry–Milnor 정리와 같은 상수 $4\pi$ 가 나타난다[^4].

[^1]: W. Fenchel, "Über Krümmung und Windung geschlossener Raumkurven", *Mathematische Annalen* 101, 1929, pp. 238–252.

[^2]: I. Fáry, "Sur la courbure totale d'une courbe gauche faisant un nœud", *Bulletin de la Société Mathématique de France* 77, 1949, pp. 128–138.

[^3]: J. W. Milnor, "On the total curvature of knots", *Annals of Mathematics* 52, 1950, pp. 248–257.

[^4]: T. Ekholm, B. White, D. Wienholtz, "Embeddedness of minimal surfaces with total boundary curvature at most 4π", *Annals of Mathematics* 155, 2002, pp. 209–234.

# 연관 문서

## 선수지식

- [곡률](curvature.md)

## 더 알아보기

아직 연결한 문서가 없다.

#differential_geometry #topology #analysis
