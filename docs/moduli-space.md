# 모듈라이 공간

# 개요

**모듈라이 공간(moduli space)** 은 어떤 종류의 기하적 대상의 동형류를 점으로 갖고, 대상이 연속적으로 변하는 것을 점이 움직이는 것으로 나타내는 공간이다. 평면의 직선 $ax+by+c=0$ 은 계수의 비 $(a:b:c)$ 로 정해지므로 직선 전체는 사영평면의 점 전체와 짝지어지고, 직선을 움직이는 것은 점을 움직이는 것이다. 분류할 대상을 이렇게 점으로 늘어놓으면 대상이 몇 개의 수로 정해지는지, 어떻게 퇴화하는지를 공간의 차원과 경계로 물을 수 있다.

# 직관

평면의 직선 하나는 $ax+by+c=0$ 으로 적힌다. 계수를 상수배해도 같은 직선이므로 직선을 정하는 것은 비 $(a:b:c)$ 하나다. 이 비는 $\mathbb P^2$ 의 점 하나이고, 직선을 연속적으로 움직이면 그 점도 연속적으로 움직인다. 평면의 직선 전체는 $\mathbb P^2$ 의 점 전체와 하나씩 짝지어진다.

같은 셈을 평면의 [원뿔곡선](conic-sections.md)에 한다. 원뿔곡선은 다음 꼴의 방정식이다.

$$
ax^2+bxy+cy^2+dx+ey+f=0
$$

계수는 여섯이고 상수배를 지우면 $\mathbb P^5$ 의 점이 된다. 그런데 매끄러운 원뿔곡선만 모으면 판별식이 $0$ 이 아닌 점들, 곧 $\mathbb P^5$ 의 열린 부분이다.

타원 하나를 납작하게 눌러 두 직선으로 쪼개지는 극한을 보면 극한의 점은 그 열린 부분 밖에 있다. 매끄러운 것만 모은 공간은 콤팩트가 아니다.

쪼개진 원뿔곡선까지 전부 넣으면 $\mathbb P^5$ 를 되찾으므로 이 경우에는 퇴화를 다 넣어도 된다. 평면 안의 위치를 잊고 대상의 동형류만 셀 때는 그렇지 않다. 동형류를 세려면 좌표변환으로 옮겨지는 대상을 한 점으로 모아야 하는데, 자기동형이 큰 대상에서는 그렇게 모을 때 서로 다른 동형류까지 한 점으로 끌려온다. 넣을 대상을 가려 그 일이 생기지 않게 하는 조건이 안정성이다.

# 정의

모듈라이 문제는 함자로 적는다. 분류할 대상의 종류를 정하고, 스킴 $S$ 마다 $S$ 위의 그 대상의 족을 생각한다. 족은 $S$ 로 가는 사상 $X\to S$ 로서 각 점 $s\in S$ 의 섬유 $X_s$ 가 그 종류의 대상인 것이다.

**모듈라이 함자(moduli functor)** 는 스킴 $S$ 에 $S$ 위의 족의 동형류 집합 $F(S)$ 를 대응시키고, 사상 $T\to S$ 에 족의 당김을 대응시키는 반변 함자다. 곧 스킴의 범주에서 집합의 범주로 간다.

**섬세 모듈라이 공간(fine moduli space)** 은 $F$ 를 표현하는 스킴 $M$ 이다. 곧 다음 자연 동형이 있는 것이다.

$$
F(S)\cong \mathrm{Hom}(S,M)
$$

$S=M$ 과 항등사상에 대응하는 족 $\mathcal U\to M$ 을 **보편족(universal family)** 이라 한다. 임의의 족 $X\to S$ 는 유일한 사상 $S\to M$ 에 따른 $\mathcal U$ 의 당김과 동형이다.

평면의 직선을 분류하는 함자는 직관 절의 $\mathbb P^2$ 가 표현한다. 보편족은 $\lbrace(p,\ell):p\in\ell\rbrace\subset\mathbb P^2\times\mathbb P^2$ 를 $\ell$ 로 사영한 것이고, 점 $\ell$ 위의 섬유가 직선 $\ell$ 자신이다.

**조대 모듈라이 공간(coarse moduli space)** 은 [자연변환](natural-transformations.md) $\eta\colon F\to \mathrm{Hom}(-,M)$ 을 갖춘 스킴 $M$ 으로 다음 둘을 만족하는 것이다. 첫째, 임의의 $\eta'\colon F\to\mathrm{Hom}(-,N)$ 이 유일한 $M\to N$ 을 거쳐 간다. 둘째, 체 $k$ 가 대수적으로 닫혀 있으면 $\eta$ 가 주는 $F(\mathrm{Spec}\thinspace k)\to \mathrm{Hom}(\mathrm{Spec}\thinspace k,M)$ 이 전단사다.

둘째 조건이 $M$ 의 점을 동형류와 짝지어 준다. 조대 모듈라이 공간에는 보편족이 없어도 된다.

[타원곡선](elliptic-curves.md)의 동형류는 [j 불변량](j-invariant.md)으로 정해지므로 직선 $\mathbb A^1$ 이 조대 모듈라이 공간이다. 모든 타원곡선이 자기동형 $-1$ 을 가지므로 이 공간 위에는 보편족이 없고, 섬세 모듈라이 공간이 아니다.

## 안정성

**안정성 조건(stability condition)** 은 분류할 대상의 종류를 좁히는 조건으로, 자기동형군이 유한하거나 환원적 군의 궤도가 닫히게 하는 것이다. 좁힌 종류의 모듈라이 함자가 콤팩트한 조대 모듈라이 공간을 갖는 경우에 쓴다.

[곡선의 모듈라이 공간](moduli-of-curves.md)에서 이 조건은 노드만 특이점으로 허용하고 자기동형군이 유한하기를 요구하는 것이고, [벡터다발](vector-bundles.md)에서는 모든 진부분다발의 기울기가 전체의 기울기보다 작기를 요구하는 것이다. 기울기는 차수를 계수로 나눈 값이다.

# 성질

## 자기동형과 표현가능성

자명하지 않은 자기동형을 갖는 대상이 분류 대상에 들어 있으면 모듈라이 함자가 표현 가능하지 않은 경우가 생긴다.

증명은 꼬인 족을 만드는 데서 시작한다. 대상 $X_0$ 의 자기동형 $\sigma$ 가 유한 위수 $n$ 이라 하고, $\sigma$ 로 꼬아 만든 족 $X\to S$ 를 잡는다. 기저 $S$ 를 연결이고 자명하지 않은 $n$ 차 덮개를 갖는 것으로 두면, $X$ 는 모든 섬유가 $X_0$ 과 동형이지만 전체로는 자명한 족 $X_0\times S$ 와 동형이 아니다. 표현가능성이 성립하면 두 족이 모두 상수 사상 $S\to M$ 의 당김이므로 동형이어야 한다. 모순이다.

타원곡선이 그런 예다. 모든 타원곡선이 $y\mapsto -y$ 를 자기동형으로 가지므로 $j$ 불변량이 주는 아핀직선은 조대 모듈라이 공간이지만 섬세 모듈라이 공간이 아니다. 섬세한 것을 되찾으려면 스킴 대신 [대수적 스택](algebraic-stacks.md)을 쓰거나, 표시점을 더해 자기동형을 없앤다.

## 기하 불변량 이론에 따른 구성

모듈라이 공간을 만드는 한 방법은 대상을 좌표와 함께 매개하는 큰 공간 $H$ 를 먼저 잡고 좌표의 선택을 군 $G$ 의 작용으로 지우는 것이다. $H$ 로는 [Hilbert 스킴](hilbert-scheme.md)이나 사영공간을 쓰고 $G$ 는 환원적 군이다. 모듈라이 공간은 다음 몫으로 얻는다.

$$
M=H^{s}/\negthinspace\negthinspace/G
$$

$H^s$ 는 안정점의 집합이고 $/\negthinspace\negthinspace/$ 는 [기하 불변량 이론](geometric-invariant-theory.md)의 몫이다. $H$ 가 아핀이면 불변 [다항식환](polynomial-rings.md) $\mathbb C\lbrack H\rbrack^G$ 의 스펙트럼으로 몫을 정의하고, 이때 궤도가 닫힌 점들만 서로 다른 점으로 남는다[^1]. 안정성 조건의 한 출처가 이것이다. 궤도가 닫히지 않은 점을 빼지 않으면 몫의 점이 궤도와 일대일로 대응하지 않는다.

## 변형이론과 차원

대상 $X$ 의 점에서 모듈라이 공간의 접공간과 장애는 $X$ 의 변형이 만드는 코호몰로지로 센다. 매끄러운 다양체 $X$ 의 경우 [접다발](tangent-bundle.md) $T_X$ 의 코호몰로지다.

| 군 | 뜻 |
| --- | --- |
| $H^0(X,T_X)$ | $X$ 의 무한소 자기동형 |
| $H^1(X,T_X)$ | 일차 변형. 모듈라이 공간의 접공간 |
| $H^2(X,T_X)$ | 변형을 잇는 데 걸리는 장애 |

$H^0(X,T_X)=0$ 이고 $H^2(X,T_X)=0$ 이면 모듈라이 공간이 그 점 근처에서 매끄러운 공간의 유한군 몫이고 차원이 $\dim H^1(X,T_X)$ 다. 종수 $g\ge2$ 인 곡선에서는 $H^0$ 이 $0$ 이고 $H^2$ 가 차원 이유로 사라지므로, Riemann–Roch 로 차원이 $3g-3$ 으로 나온다.

# 활용

- 사영공간과 Grassmann 다양체. $\mathbb P^n$ 은 $n+1$ 차원 벡터공간의 직선의 모듈라이 공간이고, [Grassmann 다양체](grassmannian.md) $\mathrm{Gr}(k,n)$ 은 $k$ 차원 부분공간의 모듈라이 공간이다. 둘 다 섬세하고, 보편족은 각각 보편 직선다발과 보편 부분다발이다.
- Hilbert 스킴. 고정한 사영공간 안에서 Hilbert 다항식이 정해진 닫힌 부분스킴의 모듈라이 공간이다. 기하 불변량 이론 구성에서 $H$ 로 쓰인다.
- 곡선과 사상의 모듈라이. 종수 $g$ 안정곡선의 모듈라이 공간이 $\overline{\mathcal M_g}$ 이고, 여기에 대상을 안정 사상으로 바꾸면 [Gromov–Witten 불변량](gromov-witten-invariants.md)을 정의하는 공간이 나온다.
- 벡터다발의 모듈라이. 곡선 위의 안정 [벡터다발의 모듈라이 공간](moduli-of-vector-bundles.md)은 [사영다양체](projective-varieties.md)이고, 그 점이 기울기 조건을 만족하는 다발의 동형류다. 콤팩트 [Riemann 곡면](riemann-surfaces.md)에서 차수가 $0$ 인 안정 다발의 공간은 [기본군](fundamental-group.md)의 기약 유니터리 표현의 공간과 같다[^2].

[^1]: D. Mumford, J. Fogarty and F. Kirwan, *Geometric Invariant Theory*, 3rd ed., Springer, 1994.

[^2]: M. S. Narasimhan and C. S. Seshadri, "Stable and Unitary Vector Bundles on a Compact Riemann Surface", Annals of Mathematics **82** (1965), 540–567.

# 연관 문서

## 선수지식

- [사영다양체](projective-varieties.md)
- [Grassmann 다양체](grassmannian.md)

## 더 알아보기

- [곡선의 모듈라이 공간](moduli-of-curves.md)
- [Hilbert 스킴](hilbert-scheme.md)
- [대수적 스택](algebraic-stacks.md)
- [기하 불변량 이론](geometric-invariant-theory.md)

#algebra #category_theory #complex_analysis
