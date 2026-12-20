# Fatou 성분의 분류

# 개요

**Fatou 성분의 분류(classification of Fatou components)** 는 [복소수](complex-numbers.md) 함수 하나를 되풀이해 적용할 때 점의 움직임이 안정한 영역들이 어떤 종류일 수 있는지 정한 결과다. $f(z)=z^2$ 를 되풀이하면 단위원 안의 점은 $0$ 으로, 밖의 점은 무한대로 가고, 단위원 위에서만 가까운 두 점이 멀어진다. 이 분류는 모든 안정한 영역이 유한 번 적용한 뒤 주기적인 영역에 들어가고 주기적인 영역은 네 종류뿐임을 보여, 반복의 장기 거동을 네 경우로 나눠 다룬다.

# 직관

$f(z)=z^2$ 의 [Fatou 집합](julia-set.md)은 단위원판과 그 외부 두 성분이고 각각 $f$ 로 자기 자신에 간다. $c$ 를 $0$ 에서 조금 움직인 $z^2+c$ 에서는 성분이 여러 개 생기고 $f$ 가 성분을 다른 성분으로 옮긴다. 성분 $U$ 와 그 상 $f(U)$ 를 차례로 따라가면 성분의 열 $U, f(U), f^2(U),\dots$ 이 나온다.

이 열이 같은 성분을 두 번 지나면 그 뒤로는 유한 개의 성분을 돌고, 성분 위에서 $f$ 의 거듭제곱이 자기사상이 된다. 열이 한 번도 같은 성분을 지나지 않는 경우를 배제할 수 있는지가 남는 문제다. 그런 성분이 있으면 그 위에서 복소구조를 조금씩 비틀어 서로 다른 유리함수를 무한히 많이 만들 수 있는데, 차수 $d$ 유리함수 전체는 $2d+1$ 차원이라 무한히 많은 독립 방향을 담지 못한다.

# 정의

## Fatou 성분

유리함수 $f$ 의 Fatou 집합 $F(f)$ 의 연결성분을 **Fatou 성분(Fatou component)** 이라 한다. $f$ 는 성분을 성분으로 보내므로 성분의 집합 위에 사상이 유도된다.

성분 $U$ 가 어떤 $p\ge 1$ 에서 $f^p(U)=U$ 이면 **주기 성분(periodic component)**, 어떤 $n$ 에서 $f^n(U)$ 가 주기 성분이면 **최종 주기 성분(eventually periodic component)** 이라 한다. 최종 주기가 아닌 성분을 **방황 영역(wandering domain)** 이라 한다.

$z^2$ 의 두 성분은 주기 $1$ 인 주기 성분이다. $z^2-1$ 에서 $0$ 과 $-1$ 은 서로를 오가므로 $0$ 을 포함하는 성분과 $-1$ 을 포함하는 성분은 주기 $2$ 인 주기 성분이다. $1$ 을 포함하는 성분은 $f(1)=0$ 이라 다음 단계에 $0$ 의 성분으로 들어가는 최종 주기 성분이고, 그 자신은 주기 성분이 아니다.

## 주기 성분의 네 유형

주기 $p$ 인 성분 $U$ 에서 $g=f^p$ 를 보고 $U$ 위의 궤도가 어디로 가는지로 가른다.

- **유인 영역(attracting basin)** 은 $U$ 안에 $\vert g'(z_0)\vert\lt 1$ 인 고정점 $z_0$ 이 있고 모든 궤도가 $z_0$ 으로 가는 성분이다. $\vert g'(z_0)\vert=0$ 인 경우를 초유인(superattracting)이라 한다. $z^2$ 의 단위원판이 $0$ 의 초유인 영역이다.
- **포물선 영역(parabolic basin)** 은 $\partial U$ 의 점 $z_0$ 이 $g(z_0)=z_0$ 과 $g'(z_0)=1$ 을 만족하고 모든 궤도가 $z_0$ 으로 가는 성분이다. $U$ 안에 고정점이 없다. $z+z^2$ 은 $0$ 에서 $g'(0)=1$ 이고, 음의 실축 위의 작은 구간에서 출발한 궤도가 $0$ 으로 간다.
- **Siegel 원판(Siegel disk)** 은 $g$ 가 $U$ 에서 원판의 [무리수](irrational-numbers.md) 회전과 등각동형인 성분이다. 궤도가 불변 원에 머문다. $\theta$ 가 황금비의 역수일 때 $e^{2\pi i\theta}z+z^2$ 은 $0$ 을 포함하는 Siegel 원판을 갖는다.
- **Herman 환(Herman ring)** 은 $g$ 가 $U$ 에서 원환의 무리수 회전과 등각동형인 성분이다. $U$ 가 단순연결이 아니다. 다항식에는 Herman 환이 없다. [최대 절댓값 원리](maximum-modulus-principle.md)로 다항식의 유계 Fatou 성분은 단순연결이다.

# 성질

## Sullivan 의 방황 영역 정리

Sullivan 의 방황 영역 정리(no wandering domains theorem)에 따르면, 차수 $d\ge 2$ 유리함수의 Fatou 집합에는 방황 영역이 없다[^1].

증명은 방황 영역에서 매개변수 족을 만들어 차원을 세는 데서 시작한다. 방황 영역 $U$ 가 있다고 하자. $U$ 위에 Beltrami 계수(Beltrami coefficient)를 자유롭게 주고, 궤도를 따라 상과 원상으로 옮겨 $f$ 불변인 계수 $\mu$ 로 늘린다. $U$ 가 방황 영역이므로 궤도가 자기 자신으로 돌아오지 않고, 따라서 옮기는 과정에서 조건이 충돌하지 않는다.

가측 Riemann 사상 정리(measurable Riemann mapping theorem)가 $\mu$ 를 실현하는 [준등각 사상](quasiconformal-maps.md) $h$ 를 주고, $h\circ f\circ h^{-1}$ 이 다시 차수 $d$ 유리함수가 된다. $U$ 위의 Beltrami 계수를 고르는 자유도는 무한차원인데 차수 $d$ 유리함수 전체는 $2d+1$ 차원이므로, 서로 다른 계수가 같은 함수를 주는 방향이 있어야 한다. 그 방향을 추적하면 $U$ 가 방황 영역이라는 가정에 모순이 나온다.

## 주기 성분의 분류

주기 Fatou 성분은 유인 영역, 포물선 영역, Siegel 원판, Herman 환 가운데 하나다.

증명은 $U$ 위에서 $g=f^p$ 의 궤도의 극한집합을 보는 데서 시작한다. [Montel 정리](montel-theorem.md)로 $g^n$ 의 부분열이 수렴하고, 극한이 상수이면 그 값이 $U$ 안의 고정점이거나 $\partial U$ 의 고정점이어서 앞의 두 유형이 나온다. 극한이 상수가 아니면 $g$ 가 $U$ 의 등각 자기동형이고, 단순연결이면 원판의 회전, 아니면 환의 회전이다.

유인 영역이나 포물선 영역의 주기 순환마다 그 순환의 성분 안에 임계점이 적어도 하나 있으므로, 임계점 개수 $2d-2$ 가 그런 순환의 개수를 제한한다. Siegel 원판과 Herman 환은 임계점을 포함하지 않고, 그 경계는 임계점 궤도의 폐포에 포함된다. Siegel 원판이 존재하는 승수는 [Siegel 선형화 정리](siegel-linearization.md)가 회전수의 Diophantine 조건으로 준다.

# 활용

## 유리사상의 동역학 분해

Riemann 구면의 동역학을 Julia 집합 위의 혼돈 부분과 Fatou 집합 위의 규칙적 부분으로 가르고, 뒤쪽을 이 분류가 전부 적어 준다. 주기 성분의 순환은 유한 개이고 각 유형이 임계점으로 제한되므로 차수 $d$ 가 정해지면 Fatou 쪽 구조의 가능한 모양이 유한 개다.

## Newton 법의 수렴 영역

[Newton 법](newton-method.md)의 유인 영역은 Newton 사상의 초유인 Fatou 성분이다. 분류가 다른 유형의 성분도 나타날 수 있다고 말하므로, 어떤 다항식에서는 근으로 가지 않는 열린 집합이 생긴다. 주기 $2$ 이상의 유인 영역이 그런 집합이다. $z^3-2z+2$ 의 Newton 사상은 $0$ 과 $1$ 을 서로 오가므로, $0$ 근방에서 출발한 Newton 반복은 근으로 가지 않는다.

## 매개변수 공간

준등각 변형으로 얻은 족이 유리함수 공간 안의 부분다양체가 되고, 그 차원을 세는 논증이 [Mandelbrot 집합](mandelbrot-set.md)의 쌍곡 성분 연구에 쓰인다. 쌍곡 성분 안에서 모든 사상이 준등각으로 서로 옮겨지므로 Julia 집합의 위상형이 같다.

[^1]: D. Sullivan, "Quasiconformal homeomorphisms and dynamics I", *Annals of Mathematics* 122 (1985), 401–418. 분류 전체의 서술은 J. Milnor, *Dynamics in One Complex Variable*, 3rd ed. (2006), §16 에 주기 성분의 네 유형과 방황 영역 정리가 있다.

# 연관 문서

## 선수지식

- [Julia 집합](julia-set.md)
- [준등각 사상](quasiconformal-maps.md)

## 더 알아보기

- [Mandelbrot 집합](mandelbrot-set.md)
- [Siegel 선형화 정리](siegel-linearization.md)
- [Eremenko–Lyubich 류](eremenko-lyubich-class.md)

#complex_analysis #analysis #topology
